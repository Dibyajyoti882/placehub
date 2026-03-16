import { useState, useEffect, useCallback, useRef } from 'react'
import api from '../utils/api'

/**
 * useFetch – generic data fetching hook with cancel support
 * @param {string|null} url   – API endpoint (null = skip)
 * @param {object}      opts  – { deps: [], immediate: true }
 */
export function useFetch(url, { deps = [], immediate = true } = {}) {
  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(!!url && immediate)
  const [error,   setError]   = useState(null)
  const abortRef = useRef(null)

  const fetch = useCallback(async (overrideUrl) => {
    const target = overrideUrl || url
    if (!target) return
    // Cancel previous
    abortRef.current?.abort()
    abortRef.current = new AbortController()
    setLoading(true)
    setError(null)
    try {
      const res = await api.get(target, { signal: abortRef.current.signal })
      setData(res.data)
    } catch (e) {
      if (e.name !== 'CanceledError' && e.code !== 'ERR_CANCELED') setError(e)
    } finally {
      setLoading(false)
    }
  }, [url]) // eslint-disable-line

  useEffect(() => {
    if (immediate && url) fetch()
    return () => abortRef.current?.abort()
  }, [url, ...deps]) // eslint-disable-line

  return { data, loading, error, setData, refetch: fetch }
}

export default useFetch
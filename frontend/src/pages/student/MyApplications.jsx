import { useState, useMemo } from 'react'
import useFetch from '../../hooks/useFetch'
import ApplicationCard from '../../components/student/ApplicationCard'
import LoadingSpinner from '../../components/shared/LoadingSpinner'
import EmptyState from '../../components/shared/EmptyState'
import { useNavigate } from 'react-router-dom'

const TABS = ['All','Applied','Shortlisted','Selected','Rejected']

export default function MyApplications() {
  const { data, loading } = useFetch('/student/applications')
  const [activeTab, setTab] = useState('All')
  const navigate = useNavigate()

  const apps = data || []

  const counts = useMemo(() => {
    const c = { All:apps.length }
    TABS.slice(1).forEach(t => { c[t] = apps.filter(a=>a.status===t).length })
    return c
  }, [apps])

  const shown = useMemo(() =>
    activeTab === 'All' ? apps : apps.filter(a => a.status === activeTab)
  , [apps, activeTab])

  if (loading) return <LoadingSpinner/>

  const TAB_COLORS = { All:'#06b6d4', Applied:'#06b6d4', Shortlisted:'#f59e0b', Selected:'#10b981', Rejected:'#ef4444' }
  const ac = TAB_COLORS[activeTab] || '#06b6d4'

  return (
    <div style={{ maxWidth:920, margin:'0 auto', padding:'36px 24px 60px', fontFamily:"'Outfit',sans-serif" }}>

      {/* Header */}
      <div style={{ marginBottom:30 }}>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, color:'#e2e8f8', margin:'0 0 6px', letterSpacing:'-.02em' }}>
          My <span style={{ background:'linear-gradient(135deg,#06b6d4,#7c3aed)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Applications</span>
        </h1>
        <p style={{ color:'#334155', fontSize:14, margin:0 }}>Track the status of every application in one place</p>
      </div>

      {/* Status tabs */}
      <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:28, padding:'6px', background:'rgba(255,255,255,.02)', borderRadius:16, border:'1px solid rgba(255,255,255,.06)', width:'fit-content' }}>
        {TABS.map(t => {
          const tc = TAB_COLORS[t]
          const active = activeTab === t
          return (
            <button key={t} onClick={()=>setTab(t)} style={{ padding:'9px 18px', borderRadius:11, fontSize:13, fontWeight:700, cursor:'pointer', border:`1px solid ${active?tc+'55':'transparent'}`, background:active?`${tc}18`:'transparent', color:active?tc:'#475569', transition:'all .25s', fontFamily:"'Outfit',sans-serif", display:'flex', alignItems:'center', gap:7 }}>
              {t}
              {counts[t] > 0 && (
                <span style={{ padding:'1px 7px', background:active?`${tc}30`:'rgba(255,255,255,.07)', borderRadius:999, fontSize:11, fontWeight:800, color:active?tc:'#475569' }}>
                  {counts[t]}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Results */}
      {!shown.length
        ? <EmptyState icon="📭" title={activeTab==='All'?"No applications yet":"No "+activeTab+" applications"} sub={activeTab==='All'?"Start applying to jobs to track them here.":"Nothing here right now."} action={activeTab==='All'?()=>navigate('/student/jobs'):()=>setTab('All')} actionLabel={activeTab==='All'?'Browse Jobs':'View All'}/>
        : (
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            {shown.map(app => <ApplicationCard key={app._id} app={app}/>)}
          </div>
        )
      }
    </div>
  )
}
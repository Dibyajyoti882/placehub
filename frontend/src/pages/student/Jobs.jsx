import { useState, useMemo } from 'react'
import useFetch from '../../hooks/useFetch'
import JobCard from '../../components/shared/JobCard'
import JobFilters from '../../components/student/JobFilters'
import LoadingSpinner from '../../components/shared/LoadingSpinner'
import EmptyState from '../../components/shared/EmptyState'
import api from '../../utils/api'

const DEF_FILTERS = { search:'', domain:'', type:'', location:'', sort:'' }

export default function Jobs() {
  const { data, loading, setData } = useFetch('/jobs')
  const { data: applied }          = useFetch('/student/applications')
  const [filters,   setFilters]    = useState(DEF_FILTERS)
  const [applying,  setApplying]   = useState({})

  const allJobs    = data?.jobs || data || []
  const appliedIds = new Set((applied||[]).map(a=>a.job?._id||a.job))

  const filtered = useMemo(() => {
    let j = [...allJobs]
    const { search, domain, type, location, sort } = filters
    if (search)   j = j.filter(x => `${x.title} ${x.recruiter?.companyName||x.company} ${x.skills?.join(' ')}`.toLowerCase().includes(search.toLowerCase()))
    if (domain)   j = j.filter(x => x.domain   === domain)
    if (type)     j = j.filter(x => x.type     === type)
    if (location) j = j.filter(x => x.location === location)
    if (sort === 'Latest')           j.sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt))
    if (sort === 'Highest Package')  j.sort((a,b)=>(parseFloat(b.package)||0)-(parseFloat(a.package)||0))
    if (sort === 'Deadline Soon')    j.sort((a,b)=>new Date(a.lastDate)-new Date(b.lastDate))
    return j
  }, [allJobs, filters])

  const applyToJob = async id => {
    setApplying(p=>({...p,[id]:true}))
    try { await api.post(`/jobs/${id}/apply`) }
    catch(e){ console.error(e) }
    finally { setApplying(p=>({...p,[id]:false})) }
  }

  if (loading) return <LoadingSpinner/>

  return (
    <div style={{ maxWidth:1380, margin:'0 auto', padding:'36px 24px 60px', fontFamily:"'Outfit',sans-serif" }}>

      {/* Header */}
      <div style={{ marginBottom:28 }}>
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <div>
            <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, color:'#e2e8f8', margin:'0 0 6px', letterSpacing:'-.02em' }}>
              Browse <span style={{ background:'linear-gradient(135deg,#06b6d4,#7c3aed)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Opportunities</span>
            </h1>
            <p style={{ color:'#334155', fontSize:14, margin:0 }}>Discover roles curated for you from top companies</p>
          </div>
          <div style={{ padding:'10px 20px', background:'rgba(6,182,212,.08)', border:'1px solid rgba(6,182,212,.22)', borderRadius:12 }}>
            <span style={{ fontFamily:"'Playfair Display',serif", fontSize:22, color:'#67e8f9' }}>{allJobs.length}</span>
            <span style={{ fontSize:12, color:'#475569', marginLeft:8, fontWeight:700, letterSpacing:'.06em', textTransform:'uppercase' }}>Active Jobs</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div style={{ marginBottom:28 }}>
        <JobFilters filters={filters} onChange={setFilters} total={allJobs.length} filtered={filtered.length}/>
      </div>

      {/* Results */}
      {!filtered.length
        ? <EmptyState icon="🔭" title="No jobs found" sub="Try adjusting your filters or search query" action={()=>setFilters(DEF_FILTERS)} actionLabel="Clear Filters"/>
        : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }} className="ph-jg">
            {filtered.map((job,i)=>(
              <div key={job._id} style={{ animationDelay:`${i*.05}s` }}>
                <JobCard job={job} applied={appliedIds.has(job._id)} onApply={applyToJob}/>
              </div>
            ))}
          </div>
        )
      }

      <style>{`
        @media(max-width:1100px){ .ph-jg{grid-template-columns:1fr 1fr!important} }
        @media(max-width:640px) { .ph-jg{grid-template-columns:1fr!important}     }
      `}</style>
    </div>
  )
}
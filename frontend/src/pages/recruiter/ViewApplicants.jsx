import { useState, useMemo } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import useFetch from '../../hooks/useFetch'
import ApplicantCard from '../../components/recruiter/ApplicantCard'
import LoadingSpinner from '../../components/shared/LoadingSpinner'
import EmptyState from '../../components/shared/EmptyState'
import Badge from '../../components/shared/Badge'

const COLORS = ['#06b6d4','#7c3aed','#ec4899','#10b981','#f59e0b','#4f46e5','#ef4444','#14b8a6']
const gc = n => COLORS[(n?.charCodeAt(0)||65) % COLORS.length]

export default function ViewApplicants() {
  const navigate               = useNavigate()
  const [params]               = useSearchParams()
  const { data: jobs, loading: l1 } = useFetch('/recruiter/jobs')
  const [selectedJob, setJob]  = useState(params.get('job')||null)
  const [statusFilter, setSF]  = useState('All')

  const jobList = jobs?.jobs || jobs || []

  const activeJob = selectedJob ? jobList.find(j=>j._id===selectedJob) : null

  const { data: apps, loading: l2, setData: setApps } = useFetch(
    selectedJob ? `/recruiter/jobs/${selectedJob}/applicants` : null,
    { deps:[selectedJob] }
  )

  const allApps = apps?.applications || apps || []

  const counts = useMemo(() => {
    const c = { All:allApps.length }
    ;['Applied','Shortlisted','Selected','Rejected'].forEach(s=>{c[s]=allApps.filter(a=>a.status===s).length})
    return c
  }, [allApps])

  const shown = useMemo(() =>
    statusFilter==='All' ? allApps : allApps.filter(a=>a.status===statusFilter)
  , [allApps, statusFilter])

  const onStatusChange = (id, newStatus) => {
    setApps(prev => {
      const list = prev?.applications || prev || []
      const updated = list.map(a=>a._id===id ? {...a,status:newStatus} : a)
      return prev?.applications ? { ...prev, applications:updated } : updated
    })
  }

  if (l1) return <LoadingSpinner/>

  return (
    <div style={{ maxWidth:1200, margin:'0 auto', padding:'36px 24px 60px', fontFamily:"'Outfit',sans-serif" }}>

      {/* Header */}
      <div style={{ marginBottom:28 }}>
        <button onClick={()=>navigate('/recruiter/dashboard')} style={{ display:'flex', alignItems:'center', gap:7, marginBottom:18, fontSize:13, color:'#475569', background:'none', border:'none', cursor:'pointer', fontFamily:"'Outfit',sans-serif", fontWeight:700, transition:'color .2s', padding:0 }}
          onMouseEnter={e=>e.currentTarget.style.color='#c4b5fd'}
          onMouseLeave={e=>e.currentTarget.style.color='#475569'}>
          ← Dashboard
        </button>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, color:'#e2e8f8', margin:'0 0 6px', letterSpacing:'-.02em' }}>
          <span style={{ background:'linear-gradient(135deg,#7c3aed,#4f46e5)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Applicants</span>
        </h1>
        <p style={{ color:'#334155', fontSize:14, margin:0 }}>Review and manage candidates for your job postings</p>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'280px 1fr', gap:22, alignItems:'start' }} className="ph-ac">

        {/* Left – Job selector */}
        <div style={{ background:'#111128', border:'1px solid rgba(255,255,255,.07)', borderRadius:22, padding:18, display:'flex', flexDirection:'column', gap:8 }}>
          <div style={{ fontSize:10.5, fontWeight:700, color:'#334155', textTransform:'uppercase', letterSpacing:'.12em', marginBottom:6 }}>Select Job</div>

          {!jobList.length
            ? <div style={{ fontSize:13, color:'#334155', padding:'12px 0', textAlign:'center' }}>No jobs posted yet</div>
            : jobList.map(job=>{
                const co = gc(job.title||'')
                const active = selectedJob===job._id
                return (
                  <button key={job._id} onClick={()=>{ setJob(job._id); setSF('All') }} style={{ padding:'14px', borderRadius:14, cursor:'pointer', textAlign:'left', border:`1px solid ${active?'rgba(124,58,237,.45)':'rgba(255,255,255,.06)'}`, background:active?'rgba(124,58,237,.12)':'rgba(255,255,255,.02)', transition:'all .25s', fontFamily:"'Outfit',sans-serif" }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <div style={{ width:34, height:34, borderRadius:10, background:co, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:900, fontSize:14, flexShrink:0 }}>
                        {(job.title||'J')[0].toUpperCase()}
                      </div>
                      <div style={{ minWidth:0 }}>
                        <div style={{ fontSize:13, fontWeight:700, color:active?'#c4b5fd':'#e2e8f8', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{job.title}</div>
                        <div style={{ fontSize:11, color:'#334155', marginTop:2 }}>{job.location}</div>
                      </div>
                    </div>
                  </button>
                )
              })
          }
        </div>

        {/* Right – Applicants */}
        <div>
          {!selectedJob
            ? (
              <div style={{ background:'#111128', border:'1px solid rgba(255,255,255,.07)', borderRadius:22, padding:'60px 24px', textAlign:'center' }}>
                <div style={{ fontSize:48, marginBottom:16 }}>👈</div>
                <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, color:'#334155', margin:'0 0 8px' }}>Select a job</h3>
                <p style={{ fontSize:14, color:'#1e293b', margin:0 }}>Choose a job posting from the left to see its applicants</p>
              </div>
            )
            : l2
              ? <LoadingSpinner fullPage={false}/>
              : (
                <div>
                  {/* Job details bar */}
                  {activeJob && (
                    <div style={{ marginBottom:18, padding:'16px 20px', background:'rgba(124,58,237,.06)', border:'1px solid rgba(124,58,237,.18)', borderRadius:16, display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
                      <div>
                        <div style={{ fontWeight:700, fontSize:15, color:'#e2e8f8' }}>{activeJob.title}</div>
                        <div style={{ fontSize:12, color:'#475569', marginTop:3 }}>{activeJob.location} · {activeJob.package}</div>
                      </div>
                      <div style={{ display:'flex', gap:8, flexWrap:'wrap', alignItems:'center' }}>
                        <Badge label={activeJob.type||'Full-Time'}/>
                        <span style={{ fontFamily:"'Playfair Display',serif", fontSize:18, color:'#c4b5fd' }}>{allApps.length}</span>
                        <span style={{ fontSize:11, color:'#475569', fontWeight:700, letterSpacing:'.06em' }}>APPLICANTS</span>
                      </div>
                    </div>
                  )}

                  {/* Status filter tabs */}
                  <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:18 }}>
                    {['All','Applied','Shortlisted','Selected','Rejected'].map(s=>{
                      const acs = { All:'#7c3aed', Applied:'#06b6d4', Shortlisted:'#f59e0b', Selected:'#10b981', Rejected:'#ef4444' }
                      const sc = acs[s]
                      const active = statusFilter===s
                      return (
                        <button key={s} onClick={()=>setSF(s)} style={{ padding:'7px 15px', borderRadius:10, fontSize:12, fontWeight:700, cursor:'pointer', border:`1px solid ${active?sc+'55':'rgba(255,255,255,.08)'}`, background:active?`${sc}18`:'rgba(255,255,255,.03)', color:active?sc:'#475569', fontFamily:"'Outfit',sans-serif", transition:'all .22s', display:'flex', alignItems:'center', gap:6 }}>
                          {s}{counts[s]>0 && <span style={{ padding:'0 5px', background:`${active?sc:colors?'rgba(255,255,255,.08)':'rgba(255,255,255,.06)'}`, borderRadius:999, fontSize:10 }}>{counts[s]}</span>}
                        </button>
                      )
                    })}
                  </div>

                  {!shown.length
                    ? <EmptyState icon="👥" title={statusFilter==='All'?'No applicants yet':`No ${statusFilter} applicants`} sub={statusFilter==='All'?'Share your job posting to start receiving applications.':''}/>
                    : (
                      <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                        {shown.map(app=><ApplicantCard key={app._id} app={app} onStatusChange={onStatusChange}/>)}
                      </div>
                    )
                  }
                </div>
              )
          }
        </div>
      </div>

      <style>{`
        @media(max-width:900px){ .ph-ac{grid-template-columns:1fr!important} }
      `}</style>
    </div>
  )
}
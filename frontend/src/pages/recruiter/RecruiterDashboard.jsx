import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import useFetch from '../../hooks/useFetch'
import StatCard from '../../components/shared/StatCard'
import LoadingSpinner from '../../components/shared/LoadingSpinner'
import EmptyState from '../../components/shared/EmptyState'
import Badge from '../../components/shared/Badge'

const COLORS = ['#06b6d4','#7c3aed','#ec4899','#10b981','#f59e0b','#4f46e5','#ef4444','#14b8a6']
const gc  = n => COLORS[(n?.charCodeAt(0)||65) % COLORS.length]
const fdt = d => d ? new Date(d).toLocaleDateString('en-IN',{ day:'2-digit', month:'short', year:'numeric' }) : 'N/A'

export default function RecruiterDashboard() {
  const { user }   = useAuth()
  const navigate   = useNavigate()
  const { data: stats, loading: l1 } = useFetch('/recruiter/stats')
  const { data: jobs,  loading: l2 } = useFetch('/recruiter/jobs')

  if (l1||l2) return <LoadingSpinner/>

  const jobList = jobs?.jobs || jobs || []
  const isApproved = user?.isApproved

  return (
    <div style={{ maxWidth:1380, margin:'0 auto', padding:'36px 24px 60px', fontFamily:"'Outfit',sans-serif" }}>

      {/* Approval banner */}
      {!isApproved && (
        <div style={{ marginBottom:24, padding:'16px 22px', background:'rgba(245,158,11,.08)', border:'1px solid rgba(245,158,11,.28)', borderRadius:16, display:'flex', alignItems:'center', gap:14, animation:'ph-fadeup .5s both' }}>
          <span style={{ fontSize:24 }}>⏳</span>
          <div>
            <div style={{ fontWeight:700, fontSize:15, color:'#fde68a', marginBottom:3 }}>Account Pending Approval</div>
            <div style={{ fontSize:13, color:'#92400e' }}>Your account is under review. You'll be able to post jobs once an admin approves it.</div>
          </div>
        </div>
      )}

      {/* Hero header */}
      <div style={{ position:'relative', borderRadius:26, overflow:'hidden', padding:'44px', marginBottom:32, background:'linear-gradient(135deg,#07071a 0%,#0d0d24 50%,#111128 100%)', border:'1px solid rgba(255,255,255,.08)' }}>
        <div style={{ position:'absolute', top:'-20%', right:'-5%', width:380, height:380, background:'radial-gradient(circle,rgba(124,58,237,.14),transparent 70%)', borderRadius:'50%', filter:'blur(55px)', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', bottom:'-30%', left:'5%', width:300, height:300, background:'radial-gradient(circle,rgba(6,182,212,.09),transparent 70%)', borderRadius:'50%', filter:'blur(50px)', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', inset:0, backgroundImage:'radial-gradient(rgba(255,255,255,.03) 1px,transparent 1px)', backgroundSize:'28px 28px', pointerEvents:'none' }}/>

        <div style={{ position:'relative', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:22 }}>
          <div style={{ display:'flex', alignItems:'center', gap:20 }}>
            <div style={{ width:68, height:68, borderRadius:20, background:'linear-gradient(135deg,#7c3aed,#4f46e5)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:30, boxShadow:'0 12px 36px rgba(124,58,237,.55)', position:'relative', overflow:'hidden', flexShrink:0 }}>
              🏢
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(255,255,255,.15),transparent)' }}/>
            </div>
            <div>
              <p style={{ margin:'0 0 5px', fontSize:12, color:'#475569', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase' }}>Recruiter Portal</p>
              <h1 style={{ margin:'0 0 8px', fontFamily:"'Playfair Display',serif", fontSize:30, color:'#e2e8f8', letterSpacing:'-.01em' }}>
                {user?.companyName || user?.name}
              </h1>
              <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                {user?.location && <span style={{ padding:'4px 12px', background:'rgba(124,58,237,.12)', border:'1px solid rgba(124,58,237,.28)', borderRadius:8, fontSize:12, color:'#c4b5fd', fontWeight:700 }}>📍 {user.location}</span>}
                <Badge label={isApproved?'Approved':'Pending Approval'} variant={isApproved?'green':'amber'} dot/>
              </div>
            </div>
          </div>

          {isApproved && (
            <button onClick={()=>navigate('/recruiter/post-job')} style={{ padding:'14px 28px', borderRadius:14, fontWeight:800, fontSize:15, background:'linear-gradient(135deg,#7c3aed,#4f46e5)', color:'#fff', border:'none', cursor:'pointer', fontFamily:"'Outfit',sans-serif", boxShadow:'0 10px 32px rgba(124,58,237,.5)', transition:'all .35s', letterSpacing:'.03em' }}
              onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 18px 44px rgba(124,58,237,.7)' }}
              onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 10px 32px rgba(124,58,237,.5)' }}>
              + Post New Job
            </button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16, marginBottom:36 }} className="ph-g4">
        {[
          { icon:'💼', label:'Active Jobs',       value:stats?.activeJobs    ?? jobList.length ?? 0, color:'#7c3aed', sub:'posted'       },
          { icon:'👥', label:'Total Applicants',  value:stats?.totalApplicants ?? 0,                 color:'#06b6d4', sub:'all time'     },
          { icon:'⭐', label:'Shortlisted',       value:stats?.shortlisted     ?? 0,                 color:'#f59e0b', sub:'this month'   },
          { icon:'🎉', label:'Offers Extended',   value:stats?.selected        ?? 0,                 color:'#10b981', sub:'selected'     },
        ].map((c,i)=><StatCard key={c.label} {...c} delay={i*.08}/>)}
      </div>

      {/* Jobs table */}
      <div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18 }}>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, color:'#e2e8f8', margin:0 }}>Your Job Postings</h2>
          {isApproved && (
            <button onClick={()=>navigate('/recruiter/post-job')} style={{ padding:'9px 20px', borderRadius:10, fontSize:13, fontWeight:700, background:'rgba(124,58,237,.1)', color:'#c4b5fd', border:'1px solid rgba(124,58,237,.28)', cursor:'pointer', fontFamily:"'Outfit',sans-serif", transition:'all .2s' }}
              onMouseEnter={e=>e.currentTarget.style.background='rgba(124,58,237,.2)'}
              onMouseLeave={e=>e.currentTarget.style.background='rgba(124,58,237,.1)'}>
              + New Job
            </button>
          )}
        </div>

        {!jobList.length
          ? <EmptyState icon="💼" title="No jobs posted yet" sub={isApproved?"Post your first job to start receiving applications.":"You'll be able to post jobs after approval."} action={isApproved?()=>navigate('/recruiter/post-job'):undefined} actionLabel="Post a Job"/>
          : (
            <div style={{ background:'#111128', border:'1px solid rgba(255,255,255,.07)', borderRadius:22, overflow:'hidden' }}>
              {/* Table header */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr auto auto auto', gap:16, padding:'14px 22px', borderBottom:'1px solid rgba(255,255,255,.06)', background:'rgba(255,255,255,.02)' }}>
                {['Job Title','Location · Package · Deadline','Type','Actions'].map(h=>(
                  <div key={h} style={{ fontSize:10.5, fontWeight:700, color:'#334155', textTransform:'uppercase', letterSpacing:'.12em' }}>{h}</div>
                ))}
              </div>

              {jobList.map((job,i)=>{
                const co = gc(user?.companyName||'')
                return (
                  <div key={job._id} style={{ display:'grid', gridTemplateColumns:'1fr auto auto auto', gap:16, padding:'18px 22px', borderBottom:i<jobList.length-1?'1px solid rgba(255,255,255,.05)':'none', alignItems:'center', transition:'background .2s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,.025)'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                    {/* Title */}
                    <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                      <div style={{ width:38, height:38, borderRadius:11, background:co, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:900, fontSize:16, flexShrink:0, boxShadow:`0 6px 16px ${co}55`, position:'relative', overflow:'hidden' }}>
                        {(user?.companyName||'C')[0].toUpperCase()}
                        <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(255,255,255,.18),transparent)' }}/>
                      </div>
                      <div>
                        <div style={{ fontWeight:700, fontSize:14, color:'#e2e8f8' }}>{job.title}</div>
                        <div style={{ fontSize:11, color:'#334155', marginTop:2 }}>{job.domain}</div>
                      </div>
                    </div>
                    {/* Meta */}
                    <div style={{ fontSize:12, color:'#475569' }}>
                      <div>📍 {job.location} · 💰 {job.package}</div>
                      <div style={{ marginTop:3 }}>📅 {fdt(job.lastDate)}</div>
                    </div>
                    {/* Badge */}
                    <Badge label={job.type||'Full-Time'}/>
                    {/* Actions */}
                    <button onClick={()=>navigate(`/recruiter/applicants?job=${job._id}`)} style={{ padding:'8px 16px', borderRadius:10, fontSize:12, fontWeight:700, background:'rgba(124,58,237,.1)', color:'#c4b5fd', border:'1px solid rgba(124,58,237,.28)', cursor:'pointer', fontFamily:"'Outfit',sans-serif", transition:'all .22s', whiteSpace:'nowrap' }}
                      onMouseEnter={e=>e.currentTarget.style.background='rgba(124,58,237,.22)'}
                      onMouseLeave={e=>e.currentTarget.style.background='rgba(124,58,237,.1)'}>
                      View Applicants
                    </button>
                  </div>
                )
              })}
            </div>
          )
        }
      </div>

      <style>{`
        .ph-g4{ grid-template-columns:repeat(4,1fr)!important }
        @media(max-width:1100px){ .ph-g4{grid-template-columns:1fr 1fr!important} }
        @media(max-width:640px) { .ph-g4{grid-template-columns:1fr!important} }
        @keyframes ph-fadeup { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  )
}
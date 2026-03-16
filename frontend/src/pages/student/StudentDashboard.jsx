import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import useFetch from '../../hooks/useFetch'
import StatCard from '../../components/shared/StatCard'
import JobCard from '../../components/shared/JobCard'
import LoadingSpinner from '../../components/shared/LoadingSpinner'
import api from '../../utils/api'

const COMPANIES = ['Google','Microsoft','Amazon','Infosys','TCS','Wipro','HCL','Accenture','Flipkart','Zoho','Razorpay','CRED','Swiggy','Byju\'s','Paytm','PhonePe','Ola','Freshworks','Zomato','Meesho','Dream11','Nykaa','Groww','Sharechat']

export default function StudentDashboard() {
  const { user }     = useAuth()
  const navigate     = useNavigate()
  const { data: stats,   loading: l1 } = useFetch('/student/stats')
  const { data: jobs,    loading: l2 } = useFetch('/jobs?limit=6')
  const { data: applied, loading: l3 } = useFetch('/student/applications')
  const [applying, setApplying] = useState({})

  const appliedIds = new Set((applied||[]).map(a=>a.job?._id||a.job))

  const applyToJob = async id => {
    setApplying(p=>({...p,[id]:true}))
    try { await api.post(`/jobs/${id}/apply`) }
    catch(e){ console.error(e) }
    finally { setApplying(p=>({...p,[id]:false})) }
  }

  const profilePct  = (() => { let s=0; if(user?.name)s+=25; if(user?.phone)s+=20; if(user?.skills?.length)s+=25; if(user?.resumeUrl)s+=30; return s })()
  const profileItems = [['Name & Email',!!user?.name],['Phone Number',!!user?.phone],['Skills',!!(user?.skills?.length)],['Resume Uploaded',!!user?.resumeUrl]]

  if (l1||l2||l3) return <LoadingSpinner/>

  return (
    <div style={{ maxWidth:1380, margin:'0 auto', padding:'36px 24px 60px', fontFamily:"'Outfit',sans-serif" }}>

      {/* ── Hero header ── */}
      <div style={{ position:'relative', borderRadius:26, overflow:'hidden', padding:'48px 44px', marginBottom:32, background:'linear-gradient(135deg,#07071a 0%,#0d0d24 50%,#111128 100%)', border:'1px solid rgba(255,255,255,.08)' }}>
        <div style={{ position:'absolute', top:'-30%', right:'-5%', width:400, height:400, background:'radial-gradient(circle,rgba(6,182,212,.14),transparent 70%)', borderRadius:'50%', filter:'blur(60px)', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', bottom:'-40%', left:'10%', width:350, height:350, background:'radial-gradient(circle,rgba(124,58,237,.1),transparent 70%)', borderRadius:'50%', filter:'blur(50px)', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', inset:0, backgroundImage:'radial-gradient(rgba(255,255,255,.03) 1px,transparent 1px)', backgroundSize:'28px 28px', pointerEvents:'none' }}/>

        <div style={{ position:'relative', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:24 }}>
          <div style={{ display:'flex', alignItems:'center', gap:22 }}>
            <div style={{ width:70, height:70, borderRadius:20, background:'linear-gradient(135deg,#06b6d4,#7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:900, fontSize:30, boxShadow:'0 12px 36px rgba(6,182,212,.55)', position:'relative', overflow:'hidden', flexShrink:0 }}>
              {user?.name?.[0]?.toUpperCase()}
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(255,255,255,.2),transparent)' }}/>
            </div>
            <div>
              <p style={{ margin:'0 0 6px', fontSize:12, color:'#475569', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase' }}>Welcome back</p>
              <h1 style={{ margin:'0 0 8px', fontFamily:"'Playfair Display',serif", fontSize:30, color:'#e2e8f8', letterSpacing:'-.01em' }}>{user?.name}</h1>
              <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
                {user?.branch && <span style={{ padding:'4px 12px', background:'rgba(6,182,212,.12)', border:'1px solid rgba(6,182,212,.28)', borderRadius:8, fontSize:12, color:'#67e8f9', fontWeight:700 }}>{user.branch}</span>}
                {user?.cgpa   && <span style={{ padding:'4px 12px', background:'rgba(16,185,129,.1)', border:'1px solid rgba(16,185,129,.25)', borderRadius:8, fontSize:12, color:'#6ee7b7', fontWeight:700 }}>CGPA {user.cgpa}</span>}
              </div>
            </div>
          </div>

          {/* Profile completion ring */}
          <div style={{ textAlign:'center' }}>
            <div style={{ position:'relative', width:90, height:90, margin:'0 auto 8px' }}>
              <svg width="90" height="90" viewBox="0 0 90 90" style={{ transform:'rotate(-90deg)' }}>
                <circle cx="45" cy="45" r="38" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="5"/>
                <circle cx="45" cy="45" r="38" fill="none" stroke="url(#grad)" strokeWidth="5" strokeLinecap="round" strokeDasharray={`${2*Math.PI*38}`} strokeDashoffset={`${2*Math.PI*38*(1-profilePct/100)}`} style={{ transition:'stroke-dashoffset 1.2s ease' }}/>
                <defs><linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#06b6d4"/><stop offset="100%" stopColor="#7c3aed"/></linearGradient></defs>
              </svg>
              <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <span style={{ fontFamily:"'Playfair Display',serif", fontSize:20, color:'#e2e8f8', fontWeight:700 }}>{profilePct}%</span>
              </div>
            </div>
            <div style={{ fontSize:11, color:'#475569', fontWeight:700, letterSpacing:'.06em', textTransform:'uppercase' }}>Profile</div>
          </div>
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16, marginBottom:36 }} className="ph-g4">
        {[
          { icon:'💼', label:'Jobs Available', value:stats?.totalJobs   ?? jobs?.length ?? 0,   color:'#06b6d4', sub:'+12 today'   },
          { icon:'📤', label:'Applied',        value:stats?.applied     ?? applied?.length ?? 0, color:'#7c3aed', sub:`${appliedIds.size} total` },
          { icon:'⭐', label:'Shortlisted',    value:stats?.shortlisted ?? 0,                   color:'#f59e0b', sub:'this month'  },
          { icon:'🎉', label:'Selected',       value:stats?.selected    ?? 0,                   color:'#10b981', sub:'🎊 congrats' },
        ].map((c,i)=><StatCard key={c.label} {...c} delay={i*.08} onClick={i===0?()=>navigate('/student/jobs'):i===1?()=>navigate('/student/applications'):undefined}/>)}
      </div>

      {/* ── Main 2-col layout ── */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 340px', gap:24, alignItems:'start' }} className="ph-2col">

        {/* Left – jobs */}
        <div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18 }}>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, color:'#e2e8f8', margin:0 }}>Latest Opportunities</h2>
            <button onClick={()=>navigate('/student/jobs')} style={{ padding:'8px 18px', borderRadius:10, fontSize:13, fontWeight:700, background:'rgba(6,182,212,.1)', color:'#67e8f9', border:'1px solid rgba(6,182,212,.28)', cursor:'pointer', fontFamily:"'Outfit',sans-serif", transition:'all .2s' }}
              onMouseEnter={e=>e.currentTarget.style.background='rgba(6,182,212,.2)'}
              onMouseLeave={e=>e.currentTarget.style.background='rgba(6,182,212,.1)'}>
              View All →
            </button>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }} className="ph-g2">
            {(jobs?.jobs || jobs || []).slice(0,6).map(job=>(
              <JobCard key={job._id} job={job} applied={appliedIds.has(job._id)} onApply={applyToJob}/>
            ))}
          </div>
        </div>

        {/* Right sidebar */}
        <div style={{ display:'flex', flexDirection:'column', gap:18 }}>

          {/* Profile strength */}
          <div style={{ background:'#111128', border:'1px solid rgba(255,255,255,.07)', borderRadius:22, padding:24 }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18 }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:17, color:'#e2e8f8', margin:0 }}>Profile Strength</h3>
              <span style={{ fontSize:12, fontWeight:800, color:profilePct<60?'#f87171':profilePct<80?'#fde68a':'#6ee7b7' }}>
                {profilePct<60?'Weak':profilePct<80?'Good':'Strong'}
              </span>
            </div>
            {/* Progress bar */}
            <div style={{ height:6, background:'rgba(255,255,255,.06)', borderRadius:999, overflow:'hidden', marginBottom:18 }}>
              <div style={{ height:'100%', width:`${profilePct}%`, background:'linear-gradient(90deg,#06b6d4,#7c3aed)', borderRadius:999, transition:'width 1.2s ease' }}/>
            </div>
            {profileItems.map(([lbl,done])=>(
              <div key={lbl} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
                <div style={{ width:20, height:20, borderRadius:'50%', background:done?'rgba(16,185,129,.2)':'rgba(255,255,255,.04)', border:`1px solid ${done?'rgba(16,185,129,.4)':'rgba(255,255,255,.08)'}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, color:done?'#6ee7b7':'#334155', flexShrink:0 }}>
                  {done?'✓':'○'}
                </div>
                <span style={{ fontSize:13, color:done?'#94a3b8':'#475569', fontWeight:done?600:500 }}>{lbl}</span>
              </div>
            ))}
            <button onClick={()=>navigate('/student/profile')} style={{ width:'100%', marginTop:12, padding:'11px', borderRadius:12, fontSize:13, fontWeight:700, background:'rgba(6,182,212,.1)', color:'#67e8f9', border:'1px solid rgba(6,182,212,.28)', cursor:'pointer', fontFamily:"'Outfit',sans-serif", transition:'all .22s' }}
              onMouseEnter={e=>e.currentTarget.style.background='rgba(6,182,212,.2)'}
              onMouseLeave={e=>e.currentTarget.style.background='rgba(6,182,212,.1)'}>
              Complete Profile →
            </button>
          </div>

          {/* CTA card */}
          <div style={{ position:'relative', borderRadius:22, overflow:'hidden', padding:26 }}>
            <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,#06b6d422,#7c3aed22)', border:'1px solid rgba(6,182,212,.2)', borderRadius:22 }}/>
            <div style={{ position:'absolute', top:'-20%', right:'-10%', width:180, height:180, background:'radial-gradient(circle,rgba(6,182,212,.2),transparent)', borderRadius:'50%', filter:'blur(30px)' }}/>
            <div style={{ position:'relative' }}>
              <div style={{ fontSize:36, marginBottom:12 }}>🚀</div>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:18, color:'#e2e8f8', margin:'0 0 8px' }}>Land Your Dream Job</h3>
              <p style={{ fontSize:13, color:'#475569', lineHeight:1.7, margin:'0 0 18px' }}>Browse 500+ curated openings from top companies.</p>
              <button onClick={()=>navigate('/student/jobs')} style={{ width:'100%', padding:'12px', borderRadius:12, fontWeight:800, fontSize:14, background:'linear-gradient(135deg,#06b6d4,#7c3aed)', color:'#fff', border:'none', cursor:'pointer', fontFamily:"'Outfit',sans-serif", boxShadow:'0 8px 26px rgba(6,182,212,.4)', transition:'all .3s' }}
                onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 14px 36px rgba(6,182,212,.6)' }}
                onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 8px 26px rgba(6,182,212,.4)' }}>
                Browse Jobs ✦
              </button>
            </div>
          </div>

          {/* Platform stats */}
          <div style={{ background:'#111128', border:'1px solid rgba(255,255,255,.07)', borderRadius:22, padding:22 }}>
            <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:15, color:'#334155', margin:'0 0 16px' }}>Platform Stats</h3>
            {[['Placement Rate','94%','#10b981'],['Avg Response','2 days','#06b6d4'],['Success Stories','10K+','#7c3aed']].map(([l,v,c])=>(
              <div key={l} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
                <span style={{ fontSize:13, color:'#475569', fontWeight:500 }}>{l}</span>
                <span style={{ fontFamily:"'Playfair Display',serif", fontSize:18, color:c, fontWeight:700 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Company marquee ── */}
      <div style={{ marginTop:44, overflow:'hidden', padding:'0 0 4px' }}>
        <p style={{ fontSize:11, color:'#1e293b', fontWeight:700, letterSpacing:'.15em', textTransform:'uppercase', marginBottom:14, textAlign:'center' }}>Hiring Partners</p>
        <div style={{ display:'flex', gap:32, animation:'ph-marquee 28s linear infinite', width:'max-content' }}>
          {[...COMPANIES, ...COMPANIES].map((c,i)=>(
            <span key={i} style={{ fontSize:13, color:'#1e3a5f', fontWeight:700, whiteSpace:'nowrap', letterSpacing:'.05em', padding:'8px 18px', background:'rgba(255,255,255,.02)', border:'1px solid rgba(255,255,255,.04)', borderRadius:8 }}>{c}</span>
          ))}
        </div>
      </div>

      <style>{`
        .ph-g4{ grid-template-columns:repeat(4,1fr)!important }
        .ph-g2{ grid-template-columns:1fr 1fr!important }
        @media(max-width:1100px){ .ph-g4{grid-template-columns:1fr 1fr!important} .ph-2col{grid-template-columns:1fr!important} }
        @media(max-width:640px) { .ph-g2{grid-template-columns:1fr!important} .ph-g4{grid-template-columns:1fr!important} }
        @keyframes ph-marquee { to{transform:translateX(-50%)} }
      `}</style>
    </div>
  )
}
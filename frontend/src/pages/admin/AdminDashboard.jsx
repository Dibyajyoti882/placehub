import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import useFetch from '../../hooks/useFetch'
import StatCard from '../../components/shared/StatCard'
import LoadingSpinner from '../../components/shared/LoadingSpinner'
import Badge from '../../components/shared/Badge'
import api from '../../utils/api'
import { useState } from 'react'

export default function AdminDashboard() {
  const { user }   = useAuth()
  const navigate   = useNavigate()
  const { data: stats, loading, refetch } = useFetch('/admin/stats')
  const { data: pending, setData: setPending } = useFetch('/admin/pending-recruiters')
  const [busyMap, setBusy] = useState({})

  const approve = async id => {
    setBusy(b=>({...b,[id]:true}))
    try { await api.put('/admin/approve-recruiter/'+id); 
      setPending(p=>(p||[]).filter(r=>r.id!==id)); refetch() }
    catch(e){ console.error(e) }
    finally { setBusy(b=>({...b,[id]:false})) }
  }

  if (loading) return <LoadingSpinner/>

  const QUICK = [
    { icon:'👥', label:'Students',   color:'#06b6d4', path:'/admin/students'  },
    { icon:'🏢', label:'Recruiters', color:'#7c3aed', path:'/admin/recruiters' },
    { icon:'💼', label:'Jobs',       color:'#ec4899', path:'/admin/jobs'       },
  ]

  const ACTIVITIES = [
    { label:'Total Students',   value:stats?.students   ?? 0, max:stats?.students   ?? 1, color:'#06b6d4' },
    { label:'Active Jobs',      value:stats?.activeJobs ?? 0, max:stats?.activeJobs ?? 1, color:'#7c3aed' },
    { label:'Applications',     value:stats?.applications??0, max:stats?.applications??1, color:'#ec4899' },
    { label:'Approved Recs',    value:stats?.approvedRecruiters??0, max:stats?.recruiters??1, color:'#10b981' },
  ]

  return (
    <div style={{ maxWidth:1380, margin:'0 auto', padding:'36px 24px 60px', fontFamily:"'Outfit',sans-serif" }}>

      {/* Hero */}
      <div style={{ position:'relative', borderRadius:26, overflow:'hidden', padding:'44px', marginBottom:32, background:'linear-gradient(135deg,#07071a 0%,#0d0d24 50%,#111128 100%)', border:'1px solid rgba(255,255,255,.08)' }}>
        <div style={{ position:'absolute', top:'-20%', right:'-5%', width:380, height:380, background:'radial-gradient(circle,rgba(236,72,153,.14),transparent 70%)', borderRadius:'50%', filter:'blur(55px)', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', bottom:'-30%', left:'5%', width:300, height:300, background:'radial-gradient(circle,rgba(6,182,212,.09),transparent 70%)', borderRadius:'50%', filter:'blur(50px)', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', inset:0, backgroundImage:'radial-gradient(rgba(255,255,255,.03) 1px,transparent 1px)', backgroundSize:'28px 28px', pointerEvents:'none' }}/>

        <div style={{ position:'relative', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:20 }}>
          <div style={{ display:'flex', alignItems:'center', gap:20 }}>
            <div style={{ width:66, height:66, borderRadius:20, background:'linear-gradient(135deg,#ec4899,#7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, boxShadow:'0 12px 36px rgba(236,72,153,.55)', position:'relative', overflow:'hidden', flexShrink:0 }}>
              🛡
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(255,255,255,.15),transparent)' }}/>
            </div>
            <div>
              <p style={{ margin:'0 0 5px', fontSize:12, color:'#475569', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase' }}>Admin Control Panel</p>
              <h1 style={{ margin:'0 0 8px', fontFamily:"'Playfair Display',serif", fontSize:30, color:'#e2e8f8', letterSpacing:'-.01em' }}>Welcome, {user?.name}</h1>
              <Badge label="Admin" variant="rose" dot/>
            </div>
          </div>

          {/* Quick nav */}
          <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
            {QUICK.map(q=>(
              <button key={q.path} onClick={()=>navigate(q.path)} style={{ padding:'11px 20px', borderRadius:13, fontSize:13, fontWeight:700, background:`${q.color}14`, color:q.color, border:`1px solid ${q.color}33`, cursor:'pointer', fontFamily:"'Outfit',sans-serif", transition:'all .25s' }}
                onMouseEnter={e=>{ e.currentTarget.style.background=`${q.color}28`; e.currentTarget.style.transform='translateY(-2px)' }}
                onMouseLeave={e=>{ e.currentTarget.style.background=`${q.color}14`; e.currentTarget.style.transform='none' }}>
                {q.icon} {q.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16, marginBottom:36 }} className="ph-g4">
        {[
          { icon:'🎓', label:'Total Students',   value:stats?.students          ?? 0, color:'#06b6d4', sub:`+${stats?.newStudents??0} today`    },
          { icon:'🏢', label:'Recruiters',        value:stats?.recruiters        ?? 0, color:'#7c3aed', sub:`${stats?.pendingApproval??0} pending` },
          { icon:'💼', label:'Active Jobs',       value:stats?.activeJobs        ?? 0, color:'#ec4899', sub:`+${stats?.newJobs??0} this week`     },
          { icon:'📋', label:'Applications',      value:stats?.applications      ?? 0, color:'#10b981', sub:`+${stats?.newApps??0} today`          },
        ].map((c,i)=><StatCard key={c.label} {...c} delay={i*.08} onClick={()=>navigate(i===0?'/admin/students':i===1?'/admin/recruiters':'/admin/jobs')}/>)}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 360px', gap:24, alignItems:'start' }} className="ph-2col">

        {/* Pending approvals */}
        <div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18 }}>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, color:'#e2e8f8', margin:0 }}>Pending Approvals</h2>
            {(pending||[]).length > 0 && (
              <span style={{ padding:'3px 12px', background:'rgba(245,158,11,.12)', border:'1px solid rgba(245,158,11,.28)', borderRadius:999, fontSize:11, fontWeight:800, color:'#fde68a' }}>
                {(pending||[]).length} waiting
              </span>
            )}
          </div>

          {!(pending||[]).length
            ? (
              <div style={{ background:'#111128', border:'1px solid rgba(255,255,255,.07)', borderRadius:22, padding:'44px 24px', textAlign:'center' }}>
                <div style={{ fontSize:38, marginBottom:12 }}>✅</div>
                <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:18, color:'#334155', margin:'0 0 6px' }}>All caught up!</h3>
                <p style={{ fontSize:13, color:'#1e293b', margin:0 }}>No pending recruiter approvals</p>
              </div>
            )
            : (
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {(pending||[]).map((r,i)=>{
                  const COLORS=['#06b6d4','#7c3aed','#ec4899','#10b981','#f59e0b']
                  const co = COLORS[(r.name?.charCodeAt(0)||65)%COLORS.length]
                  return (
                    <div key={r._id} style={{ display:'flex', alignItems:'center', gap:14, padding:'18px 20px', background:'rgba(245,158,11,.05)', border:'1px solid rgba(245,158,11,.18)', borderRadius:18, animation:`ph-fadeup .5s ${i*.06}s both`, flexWrap:'wrap' }}>
                      <div style={{ width:46, height:46, borderRadius:13, background:`linear-gradient(135deg,${co},${co}88)`, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:900, fontSize:19, flexShrink:0, boxShadow:`0 6px 18px ${co}55` }}>
                        {r.name?.[0]?.toUpperCase()}
                      </div>
                      <div style={{ flex:1, minWidth:120 }}>
                        <div style={{ fontWeight:700, fontSize:15, color:'#e2e8f8' }}>{r.name}</div>
                        <div style={{ fontSize:12, color:'#475569', marginTop:2 }}>{r.companyName} · {r.email}</div>
                      </div>
                      <div style={{ display:'flex', gap:8 }}>
                        <button disabled={busyMap[r._id]} onClick={()=>approve(r._id)} style={{ padding:'9px 20px', borderRadius:10, fontSize:13, fontWeight:700, background:'linear-gradient(135deg,#10b981,#059669)', color:'#fff', border:'none', cursor:busyMap[r._id]?'not-allowed':'pointer', fontFamily:"'Outfit',sans-serif", boxShadow:'0 6px 18px rgba(16,185,129,.4)', transition:'all .25s' }}
                          onMouseEnter={e=>{ if(!busyMap[r._id]) e.currentTarget.style.transform='translateY(-2px)' }}
                          onMouseLeave={e=>e.currentTarget.style.transform='none'}>
                          {busyMap[r._id]?'…':'✓ Approve'}
                        </button>
                        <button onClick={()=>navigate('/admin/recruiters')} style={{ padding:'9px 16px', borderRadius:10, fontSize:12, fontWeight:700, background:'rgba(255,255,255,.04)', color:'#64748b', border:'1px solid rgba(255,255,255,.08)', cursor:'pointer', fontFamily:"'Outfit',sans-serif" }}>View</button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          }
        </div>

        {/* Right – Activity + Quick actions */}
        <div style={{ display:'flex', flexDirection:'column', gap:18 }}>

          {/* Platform activity */}
          <div style={{ background:'#111128', border:'1px solid rgba(255,255,255,.07)', borderRadius:22, padding:24 }}>
            <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:17, color:'#e2e8f8', margin:'0 0 20px' }}>Platform Activity</h3>
            {ACTIVITIES.map(a=>{
              const pct = a.max > 0 ? Math.min(100, Math.round((a.value/a.max)*100)) : 0
              return (
                <div key={a.label} style={{ marginBottom:18 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:7 }}>
                    <span style={{ fontSize:13, color:'#475569', fontWeight:600 }}>{a.label}</span>
                    <span style={{ fontFamily:"'Playfair Display',serif", fontSize:16, color:a.color }}>{a.value}</span>
                  </div>
                  <div style={{ height:5, background:'rgba(255,255,255,.06)', borderRadius:999, overflow:'hidden' }}>
                    <div style={{ height:'100%', width:`${pct}%`, background:`linear-gradient(90deg,${a.color},${a.color}88)`, borderRadius:999, transition:'width 1.2s ease', boxShadow:`0 0 8px ${a.color}55` }}/>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Quick Actions */}
          <div style={{ background:'#111128', border:'1px solid rgba(255,255,255,.07)', borderRadius:22, padding:22 }}>
            <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:17, color:'#e2e8f8', margin:'0 0 16px' }}>Quick Actions</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:9 }}>
              {[
                { icon:'👥', label:'Manage Students',   path:'/admin/students',   color:'#06b6d4', desc:'View, search & remove' },
                { icon:'🏢', label:'Manage Recruiters', path:'/admin/recruiters', color:'#7c3aed', desc:'Approve & manage'       },
                { icon:'💼', label:'Manage Jobs',       path:'/admin/jobs',       color:'#ec4899', desc:'Flag & remove listings' },
              ].map(a=>(
                <button key={a.path} onClick={()=>navigate(a.path)} style={{ display:'flex', alignItems:'center', gap:12, padding:'14px', borderRadius:13, cursor:'pointer', textAlign:'left', border:`1px solid rgba(255,255,255,.06)`, background:'rgba(255,255,255,.02)', transition:'all .25s', fontFamily:"'Outfit',sans-serif" }}
                  onMouseEnter={e=>{ e.currentTarget.style.background=`${a.color}10`; e.currentTarget.style.borderColor=`${a.color}33`; e.currentTarget.style.transform='translateX(4px)' }}
                  onMouseLeave={e=>{ e.currentTarget.style.background='rgba(255,255,255,.02)'; e.currentTarget.style.borderColor='rgba(255,255,255,.06)'; e.currentTarget.style.transform='none' }}>
                  <div style={{ width:36, height:36, borderRadius:11, background:`${a.color}16`, border:`1px solid ${a.color}2a`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:17, flexShrink:0 }}>{a.icon}</div>
                  <div>
                    <div style={{ fontSize:13, fontWeight:700, color:'#e2e8f8' }}>{a.label}</div>
                    <div style={{ fontSize:11, color:'#334155', marginTop:2 }}>{a.desc}</div>
                  </div>
                  <span style={{ marginLeft:'auto', color:'#334155', fontSize:14 }}>→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ph-g4{grid-template-columns:repeat(4,1fr)!important}
        @media(max-width:1100px){.ph-g4{grid-template-columns:1fr 1fr!important}.ph-2col{grid-template-columns:1fr!important}}
        @media(max-width:640px){.ph-g4{grid-template-columns:1fr!important}}
        @keyframes ph-fadeup{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
      `}</style>
    </div>
  )
}
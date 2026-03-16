import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

const NAV = {
  student:   [{ to:'/student/dashboard',    l:'Dashboard'   },{ to:'/student/jobs',         l:'Browse Jobs'  },{ to:'/student/applications', l:'Applications' },{ to:'/student/profile',      l:'Profile'      }],
  recruiter: [{ to:'/recruiter/dashboard',  l:'Dashboard'   },{ to:'/recruiter/post-job',   l:'Post Job'     },{ to:'/recruiter/applicants', l:'Applicants'   }],
  admin:     [{ to:'/admin/dashboard',      l:'Dashboard'   },{ to:'/admin/students',       l:'Students'     },{ to:'/admin/recruiters',     l:'Recruiters'   },{ to:'/admin/jobs',           l:'Jobs'         }],
}
const RC = { student:'#06b6d4', recruiter:'#7c3aed', admin:'#ec4899' }

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate         = useNavigate()
  const { pathname }     = useLocation()
  const [open, setOpen]  = useState(false)
  if (!user) return null
  const ac = RC[user.role] || '#06b6d4'

  return (
    <>
      <nav style={{ background:'rgba(3,3,8,.96)', backdropFilter:'blur(36px)', WebkitBackdropFilter:'blur(36px)', borderBottom:'1px solid rgba(255,255,255,.06)', position:'sticky', top:0, zIndex:1000, fontFamily:"'Outfit',sans-serif" }}>
        <div style={{ height:2, background:`linear-gradient(90deg,transparent 5%,${ac} 30%,${ac} 70%,transparent 95%)`, opacity:.85 }}/>
        <div style={{ maxWidth:1380, margin:'0 auto', padding:'0 24px', height:62, display:'flex', alignItems:'center', justifyContent:'space-between', gap:16 }}>

          {/* Logo */}
          <Link to="/" style={{ display:'flex', alignItems:'center', gap:10, textDecoration:'none', flexShrink:0 }}>
            <div style={{ width:36, height:36, borderRadius:11, background:'linear-gradient(135deg,#06b6d4,#7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:`0 4px 16px ${ac}88`, position:'relative', overflow:'hidden', flexShrink:0 }}>
              <span style={{ fontFamily:"'Playfair Display',serif", fontSize:17, color:'#fff', fontWeight:900 }}>P</span>
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(255,255,255,.2),transparent)' }}/>
            </div>
            <div>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:18, color:'#e2e8f8', lineHeight:1 }}>PlaceHub</div>
              <div style={{ fontSize:9, color:'#1e3a5f', letterSpacing:'.15em', textTransform:'uppercase', marginTop:2, fontWeight:700 }}>Career Gateway</div>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="ph-desk" style={{ display:'flex', alignItems:'center', gap:2, flex:1, justifyContent:'center' }}>
            {(NAV[user.role]||[]).map(lnk => {
              const active = pathname === lnk.to
              return (
                <Link key={lnk.to} to={lnk.to} style={{ display:'flex', alignItems:'center', gap:7, padding:'8px 15px', borderRadius:10, fontSize:13, fontWeight:600, textDecoration:'none', whiteSpace:'nowrap', transition:'all .22s', border:`1px solid ${active?ac+'55':'transparent'}`, background:active?`${ac}18`:'transparent', color:active?ac:'#475569', letterSpacing:'.02em' }}
                  onMouseEnter={e=>{ if(!active){ e.currentTarget.style.background='rgba(6,182,212,.09)'; e.currentTarget.style.color='#67e8f9' }}}
                  onMouseLeave={e=>{ if(!active){ e.currentTarget.style.background='transparent'; e.currentTarget.style.color='#475569' }}}>
                  {lnk.l}
                </Link>
              )
            })}
          </div>

          {/* Right */}
          <div style={{ display:'flex', alignItems:'center', gap:10, flexShrink:0 }}>
            {/* Bell */}
            <div style={{ width:34, height:34, borderRadius:9, background:'rgba(255,255,255,.03)', border:'1px solid rgba(255,255,255,.07)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', position:'relative', transition:'all .2s' }}
              onMouseEnter={e=>{ e.currentTarget.style.background=`${ac}18`; e.currentTarget.style.borderColor=`${ac}44` }}
              onMouseLeave={e=>{ e.currentTarget.style.background='rgba(255,255,255,.03)'; e.currentTarget.style.borderColor='rgba(255,255,255,.07)' }}>
              <span style={{ fontSize:14 }}>🔔</span>
              <div style={{ position:'absolute', top:7, right:7, width:6, height:6, background:'#ec4899', borderRadius:'50%', boxShadow:'0 0 6px rgba(236,72,153,.9)' }}/>
            </div>

            {/* User chip */}
            <div style={{ display:'flex', alignItems:'center', gap:10, padding:'5px 14px 5px 5px', background:'rgba(255,255,255,.03)', borderRadius:12, border:'1px solid rgba(255,255,255,.07)' }}>
              <div style={{ width:30, height:30, borderRadius:9, background:`linear-gradient(135deg,${ac},${ac}88)`, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:800, fontSize:13, boxShadow:`0 4px 12px ${ac}66`, flexShrink:0 }}>
                {user.name?.[0]?.toUpperCase()}
              </div>
              <div className="ph-desk">
                <div style={{ fontSize:13, fontWeight:700, color:'#e2e8f8', lineHeight:1 }}>{user.name}</div>
                <div style={{ fontSize:9, marginTop:3, fontWeight:800, color:ac, textTransform:'uppercase', letterSpacing:'.1em' }}>{user.role}</div>
              </div>
            </div>

            {/* Logout */}
            <button onClick={()=>{ logout(); navigate('/login') }} style={{ padding:'8px 16px', borderRadius:10, fontSize:12, fontWeight:700, background:'rgba(239,68,68,.1)', color:'#f87171', border:'1px solid rgba(239,68,68,.25)', cursor:'pointer', letterSpacing:'.04em', fontFamily:"'Outfit',sans-serif", transition:'all .2s' }}
              onMouseEnter={e=>e.currentTarget.style.background='rgba(239,68,68,.22)'}
              onMouseLeave={e=>e.currentTarget.style.background='rgba(239,68,68,.1)'}>
              Logout
            </button>

            {/* Burger */}
            <button onClick={()=>setOpen(!open)} className="ph-burger" style={{ display:'none', width:34, height:34, borderRadius:9, background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.08)', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'#94a3b8', fontSize:16, fontFamily:"'Outfit',sans-serif" }}>
              {open?'✕':'☰'}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div style={{ padding:'10px 18px 16px', borderTop:'1px solid rgba(255,255,255,.06)', display:'flex', flexDirection:'column', gap:5 }}>
            {(NAV[user.role]||[]).map(lnk=>(
              <Link key={lnk.to} to={lnk.to} onClick={()=>setOpen(false)} style={{ padding:'11px 16px', borderRadius:11, fontSize:14, fontWeight:600, textDecoration:'none', background:pathname===lnk.to?`${ac}18`:'transparent', color:pathname===lnk.to?ac:'#64748b', border:`1px solid ${pathname===lnk.to?ac+'44':'transparent'}` }}>
                {lnk.l}
              </Link>
            ))}
          </div>
        )}
      </nav>
      <style>{`@media(max-width:768px){.ph-desk{display:none!important}.ph-burger{display:flex!important}}`}</style>
    </>
  )
}
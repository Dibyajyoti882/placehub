import { useState, useRef, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

const ROLES = [
  { id:'student',   label:'Student',   icon:'🎓', desc:'Find your dream job' },
  { id:'recruiter', label:'Recruiter', icon:'🏢', desc:'Hire top talent'      },
  { id:'admin',     label:'Admin',     icon:'🛡', desc:'Manage platform'      },
]

const RC = { student:'#06b6d4', recruiter:'#7c3aed', admin:'#ec4899' }

const STATS = [
  { v:'10K+',  l:'Students Placed' },
  { v:'500+',  l:'Partner Companies' },
  { v:'94%',   l:'Placement Rate' },
  { v:'<2d',   l:'Avg Response' },
]

export default function Login() {
  const { login }          = useAuth()
  const navigate           = useNavigate()
  const cardRef            = useRef(null)
  const [role,    setRole] = useState('student')
  const [email,   setEmail] = useState('')
  const [pass,    setPass]  = useState('')
  const [showP,   setShowP] = useState(false)
  const [loading, setLoad]  = useState(false)
  const [error,   setError] = useState('')
  const ac = RC[role]

  const handleMouseMove = useCallback(e => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width  - .5) * 18
    const y = ((e.clientY - rect.top)  / rect.height - .5) * 14
    cardRef.current.style.transform = `perspective(1100px) rotateY(${x}deg) rotateX(${-y}deg) translateZ(10px)`
    const glow = cardRef.current.querySelector('.card-glow')
    if (glow) { glow.style.background = `radial-gradient(circle at ${e.clientX-rect.left}px ${e.clientY-rect.top}px,${ac}22 0%,transparent 65%)` }
  }, [ac])

  const handleMouseLeave = useCallback(() => {
    if (cardRef.current) cardRef.current.style.transform = 'perspective(1100px) rotateY(0) rotateX(0) translateZ(0)'
  }, [])

  const submit = async e => {
    e?.preventDefault()
    if (!email || !pass) { setError('Please enter your email and password'); return }
    setLoad(true); setError('')
    try {
      const user = await login(email, pass, role)
      const dest = { student:'/student/dashboard', recruiter:'/recruiter/dashboard', admin:'/admin/dashboard' }
      navigate(dest[user.role] || '/login')
    } catch(err) {
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.')
    } finally { setLoad(false) }
  }

  const INP = { width:'100%', background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.1)', borderRadius:13, color:'#e2e8f8', fontSize:14, padding:'13px 16px', outline:'none', fontFamily:"'Outfit',sans-serif", transition:'all .3s', boxSizing:'border-box' }

  return (
    <div style={{ minHeight:'100vh', background:'#030308', display:'flex', fontFamily:"'Outfit',sans-serif", position:'relative', overflow:'hidden' }}>

      {/* Background orbs */}
      <div style={{ position:'fixed', top:'-15%', left:'-10%', width:600, height:600, background:'radial-gradient(circle,rgba(6,182,212,.12),transparent 70%)', borderRadius:'50%', filter:'blur(60px)', pointerEvents:'none', animation:'ph-orb 9s ease-in-out infinite alternate' }}/>
      <div style={{ position:'fixed', bottom:'-20%', right:'-10%', width:700, height:700, background:'radial-gradient(circle,rgba(124,58,237,.1),transparent 70%)', borderRadius:'50%', filter:'blur(80px)', pointerEvents:'none', animation:'ph-orb 12s ease-in-out infinite alternate-reverse' }}/>
      <div style={{ position:'fixed', top:'40%', left:'30%', width:400, height:400, background:'radial-gradient(circle,rgba(236,72,153,.07),transparent 70%)', borderRadius:'50%', filter:'blur(70px)', pointerEvents:'none', animation:'ph-orb 7s ease-in-out infinite alternate' }}/>

      {/* Dot grid */}
      <div style={{ position:'fixed', inset:0, backgroundImage:'radial-gradient(rgba(255,255,255,.04) 1px,transparent 1px)', backgroundSize:'28px 28px', pointerEvents:'none' }}/>

      {/* ── Left branding panel ── */}
      <div className="ph-left-panel" style={{ width:'45%', minHeight:'100vh', background:'linear-gradient(160deg,#07071a 0%,#0d0d24 60%,#111128 100%)', borderRight:'1px solid rgba(255,255,255,.06)', padding:'52px 52px', display:'flex', flexDirection:'column', justifyContent:'space-between', position:'relative', overflow:'hidden' }}>

        {/* Panel diagonal beam */}
        <div style={{ position:'absolute', top:0, right:0, width:2, height:'100%', background:'linear-gradient(to bottom,transparent,rgba(6,182,212,.3),transparent)', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', bottom:'-30%', left:'-20%', width:500, height:500, background:`radial-gradient(circle,${ac}18,transparent 70%)`, borderRadius:'50%', filter:'blur(60px)', transition:'background .6s' }}/>

        {/* Logo */}
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:52 }}>
            <div style={{ width:46, height:46, borderRadius:14, background:'linear-gradient(135deg,#06b6d4,#7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:`0 8px 28px rgba(6,182,212,.5)`, position:'relative', overflow:'hidden' }}>
              <span style={{ fontFamily:"'Playfair Display',serif", fontSize:22, color:'#fff', fontWeight:900 }}>P</span>
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(255,255,255,.22),transparent)' }}/>
            </div>
            <div>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:24, color:'#e2e8f8', letterSpacing:'-.01em' }}>PlaceHub</div>
              <div style={{ fontSize:10, color:'#1e3a5f', letterSpacing:'.2em', textTransform:'uppercase', fontWeight:700, marginTop:2 }}>Career Gateway</div>
            </div>
          </div>

          {/* Hero headline */}
          <div style={{ animation:'ph-fadeup .8s cubic-bezier(.16,1,.3,1) .1s both' }}>
            <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:42, color:'#e2e8f8', lineHeight:1.2, letterSpacing:'-.02em', margin:'0 0 18px' }}>
              Launch your career<br/>
              <span style={{ backgroundImage:`linear-gradient(135deg,${ac},#a855f7)`, WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
              into orbit
              </span>
            </h1>
            <p style={{ fontSize:15, color:'#334155', lineHeight:1.8, margin:'0 0 40px', maxWidth:340 }}>
              Connect with top companies. Track every application. Land the role you deserve.
            </p>
          </div>

          {/* Stats */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:44, animation:'ph-fadeup .8s cubic-bezier(.16,1,.3,1) .25s both' }}>
            {STATS.map(s => (
              <div key={s.v} style={{ padding:'16px 18px', background:'rgba(255,255,255,.03)', border:'1px solid rgba(255,255,255,.07)', borderRadius:14 }}>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:26, color:ac, letterSpacing:'-.01em' }}>{s.v}</div>
                <div style={{ fontSize:11, color:'#334155', fontWeight:600, marginTop:4, letterSpacing:'.05em' }}>{s.l}</div>
              </div>
            ))}
          </div>

          {/* Feature list */}
          <div style={{ display:'flex', flexDirection:'column', gap:12, animation:'ph-fadeup .8s cubic-bezier(.16,1,.3,1) .4s both' }}>
            {['One dashboard for all applications','Real-time shortlist & selection alerts','Resume upload & profile completeness','AI-matched job recommendations'].map((f,i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:12 }}>
                <div style={{ width:22, height:22, borderRadius:'50%', background:`${ac}22`, border:`1px solid ${ac}44`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <span style={{ fontSize:11, color:ac }}>✓</span>
                </div>
                <span style={{ fontSize:13, color:'#475569', fontWeight:500 }}>{f}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ fontSize:12, color:'#0f172a' }}>© 2025 PlaceHub · Built with ✦</div>
      </div>

      {/* ── Right form panel ── */}
      <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'40px 32px', position:'relative' }}>

        {/* 3D card */}
        <div ref={cardRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
          style={{ width:'100%', maxWidth:460, background:'rgba(17,17,40,.9)', border:'1px solid rgba(255,255,255,.1)', borderRadius:28, padding:40, backdropFilter:'blur(48px)', WebkitBackdropFilter:'blur(48px)', position:'relative', overflow:'hidden', transition:'transform .4s cubic-bezier(.16,1,.3,1)', boxShadow:'0 40px 100px rgba(0,0,0,.6)', animation:'ph-fadeup .8s cubic-bezier(.16,1,.3,1) .15s both' }}>

          {/* Shimmer top border */}
          <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:`linear-gradient(90deg,transparent,${ac},transparent)`, opacity:.85 }}/>
          <div className="card-glow" style={{ position:'absolute', inset:0, pointerEvents:'none', transition:'background .12s', borderRadius:28 }}/>

          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:30, color:'#e2e8f8', margin:'0 0 6px', letterSpacing:'-.01em' }}>Welcome back</h2>
          <p style={{ fontSize:13, color:'#334155', margin:'0 0 28px' }}>Sign in to your PlaceHub account</p>

          {/* Role tabs */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8, marginBottom:28 }}>
            {ROLES.map(r => (
              <button key={r.id} onClick={() => { setRole(r.id); setError('') }} style={{
                padding:'12px 8px', borderRadius:13, cursor:'pointer', textAlign:'center',
                border:`1.5px solid ${role===r.id ? RC[r.id]+'66' : 'rgba(255,255,255,.07)'}`,
                background: role===r.id ? `${RC[r.id]}18` : 'rgba(255,255,255,.02)',
                transition:'all .28s', fontFamily:"'Outfit',sans-serif",
              }}>
                <div style={{ fontSize:20, marginBottom:4 }}>{r.icon}</div>
                <div style={{ fontSize:12, fontWeight:700, color:role===r.id ? RC[r.id] : '#475569' }}>{r.label}</div>
                <div style={{ fontSize:10, color:'#1e293b', marginTop:2 }}>{r.desc}</div>
              </button>
            ))}
          </div>

          {/* Error */}
          {error && (
            <div style={{ marginBottom:18, padding:'12px 16px', background:'rgba(239,68,68,.08)', border:'1px solid rgba(239,68,68,.28)', borderRadius:12, color:'#f87171', fontSize:13, display:'flex', alignItems:'center', gap:8, animation:'ph-fadeup .3s both' }}>
              <span>⚠</span>{error}
            </div>
          )}

          {/* Email */}
          <div style={{ marginBottom:14 }}>
            <label style={{ display:'block', fontSize:10.5, fontWeight:700, color:'#475569', textTransform:'uppercase', letterSpacing:'.12em', marginBottom:8 }}>Email Address</label>
            <div style={{ position:'relative' }}>
              <span style={{ position:'absolute', left:15, top:'50%', transform:'translateY(-50%)', fontSize:15, color:'#334155', pointerEvents:'none' }}>✉</span>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==='Enter'&&submit()} placeholder="your@email.com"
                style={{ ...{width:'100%',background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.1)',borderRadius:13,color:'#e2e8f8',fontSize:14,padding:'13px 16px 13px 44px',outline:'none',fontFamily:"'Outfit',sans-serif",transition:'all .3s',boxSizing:'border-box'} }}
                onFocus={e=>{ e.target.style.borderColor=`${ac}77`; e.target.style.background=`${ac}08`; e.target.style.boxShadow=`0 0 0 3px ${ac}14` }}
                onBlur={e=>{ e.target.style.borderColor='rgba(255,255,255,.1)'; e.target.style.background='rgba(255,255,255,.04)'; e.target.style.boxShadow='none' }}/>
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom:24 }}>
            <label style={{ display:'block', fontSize:10.5, fontWeight:700, color:'#475569', textTransform:'uppercase', letterSpacing:'.12em', marginBottom:8 }}>Password</label>
            <div style={{ position:'relative' }}>
              <span style={{ position:'absolute', left:15, top:'50%', transform:'translateY(-50%)', fontSize:15, color:'#334155', pointerEvents:'none' }}>🔒</span>
              <input type={showP?'text':'password'} value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==='Enter'&&submit()} placeholder="••••••••"
                style={{ ...{width:'100%',background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.1)',borderRadius:13,color:'#e2e8f8',fontSize:14,padding:'13px 48px 13px 44px',outline:'none',fontFamily:"'Outfit',sans-serif",transition:'all .3s',boxSizing:'border-box'} }}
                onFocus={e=>{ e.target.style.borderColor=`${ac}77`; e.target.style.background=`${ac}08`; e.target.style.boxShadow=`0 0 0 3px ${ac}14` }}
                onBlur={e=>{ e.target.style.borderColor='rgba(255,255,255,.1)'; e.target.style.background='rgba(255,255,255,.04)'; e.target.style.boxShadow='none' }}/>
              <button type="button" onClick={()=>setShowP(!showP)} style={{ position:'absolute', right:14, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'#475569', cursor:'pointer', fontSize:16, padding:2, transition:'color .2s' }}
                onMouseEnter={e=>e.currentTarget.style.color='#94a3b8'}
                onMouseLeave={e=>e.currentTarget.style.color='#475569'}>
                {showP ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button onClick={submit} disabled={loading} style={{ width:'100%', padding:'15px', borderRadius:14, fontWeight:800, fontSize:15, background:loading?'rgba(6,182,212,.4)':`linear-gradient(135deg,${ac},#7c3aed)`, color:'#fff', border:'none', cursor:loading?'not-allowed':'pointer', boxShadow:`0 10px 32px ${ac}55`, fontFamily:"'Outfit',sans-serif", letterSpacing:'.04em', transition:'all .35s', display:'flex', alignItems:'center', justifyContent:'center', gap:10, position:'relative', overflow:'hidden' }}
            onMouseEnter={e=>{ if(!loading){ e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow=`0 18px 44px ${ac}77` }}}
            onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow=`0 10px 32px ${ac}55` }}>
            {loading
              ? <><span style={{ width:18, height:18, border:'2.5px solid rgba(255,255,255,.3)', borderTopColor:'#fff', borderRadius:'50%', display:'inline-block', animation:'ph-spin .9s linear infinite' }}/>Signing in…</>
              : `Sign in as ${ROLES.find(r=>r.id===role)?.label} →`}
          </button>

          <p style={{ textAlign:'center', marginTop:22, fontSize:13, color:'#334155' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color:ac, fontWeight:700, textDecoration:'none', transition:'opacity .2s' }}
              onMouseEnter={e=>e.currentTarget.style.opacity='.75'}
              onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
              Create one →
            </Link>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes ph-fadeup { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes ph-orb    { from{transform:scale(1) translateY(0)} to{transform:scale(1.12) translateY(-28px)} }
        @keyframes ph-spin   { to{transform:rotate(360deg)} }
        @media(max-width:768px){ .ph-left-panel{display:none!important} }
      `}</style>
    </div>
  )
}
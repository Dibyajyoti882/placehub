import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

const BRANCHES = ['Computer Science','Information Technology','Electronics','Electrical','Mechanical','Civil','Chemical','Biotechnology','MBA','MCA','Other']
const ROLES = [
  { id:'student',   icon:'🎓', label:'Student',   desc:'Looking for jobs & internships' },
  { id:'recruiter', icon:'🏢', label:'Recruiter', desc:'Hiring talent for your company'  },
]
const RC = { student:'#06b6d4', recruiter:'#7c3aed' }

const INP_BASE = { width:'100%', background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.1)', borderRadius:13, color:'#e2e8f8', fontSize:14, padding:'13px 16px', outline:'none', fontFamily:"'Outfit',sans-serif", transition:'all .3s', boxSizing:'border-box' }
const focusStyle = ac => e => { e.target.style.borderColor=`${ac}77`; e.target.style.background=`${ac}08`; e.target.style.boxShadow=`0 0 0 3px ${ac}14` }
const blurStyle  = e => { e.target.style.borderColor='rgba(255,255,255,.1)'; e.target.style.background='rgba(255,255,255,.04)'; e.target.style.boxShadow='none' }

function Field({ label, required, children }) {
  return (
    <div>
      <label style={{ display:'block', fontSize:10.5, fontWeight:700, color:'#475569', textTransform:'uppercase', letterSpacing:'.12em', marginBottom:8, fontFamily:"'Outfit',sans-serif" }}>
        {label}{required&&<span style={{ color:'#ec4899',marginLeft:3 }}>*</span>}
      </label>
      {children}
    </div>
  )
}

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [step,    setStep]  = useState(1)
  const [loading, setLoad]  = useState(false)
  const [error,   setError] = useState('')
  const [showP,   setShowP] = useState(false)
  const [f, setF] = useState({ role:'student', name:'', email:'', password:'', confirm:'', branch:'', cgpa:'', phone:'', company:'', location:'' })
  const upd = k => e => setF(p=>({...p,[k]:e.target.value}))
  const ac = RC[f.role] || '#06b6d4'

  const nextStep = () => {
    if (!f.role||!f.name||!f.email||!f.password) { setError('Please fill all required fields'); return }
    if (f.password.length < 6) { setError('Password must be at least 6 characters'); return }
    if (f.password !== f.confirm) { setError('Passwords do not match'); return }
    setError(''); setStep(2)
  }

  const submit = async () => {
    if (f.role==='student' && !f.branch) { setError('Please select your branch'); return }
    setLoad(true); setError('')
    try {
      const payload = { role:f.role, name:f.name, email:f.email, password:f.password, ...(f.role==='student' ? { branch:f.branch, cgpa:f.cgpa, phone:f.phone } : { companyName:f.company, location:f.location }) }
      const user = await register(payload)
      const dest = { student:'/student/dashboard', recruiter:'/recruiter/dashboard' }
      navigate(dest[user.role] || '/login')
    } catch(e) { setError(e.response?.data?.message || 'Registration failed. Try again.') }
    finally { setLoad(false) }
  }

  const StepDot = ({ n }) => {
    const done    = n < step
    const current = n === step
    return (
      <div style={{ display:'flex', alignItems:'center', gap:0 }}>
        <div style={{ width:34, height:34, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:13, transition:'all .4s', border:`2px solid ${done||current ? ac : 'rgba(255,255,255,.1)'}`, background:done ? ac : current ? `${ac}22` : 'transparent', color:done ? '#fff' : current ? ac : '#334155', boxShadow:current ? `0 0 18px ${ac}66` : 'none', fontFamily:"'Outfit',sans-serif" }}>
          {done ? '✓' : n}
        </div>
        {n < 2 && <div style={{ width:80, height:2, background:`linear-gradient(90deg,${done?ac:'rgba(255,255,255,.08)'} 0%,${step>n?ac:'rgba(255,255,255,.08)'} 100%)`, transition:'background .5s' }}/>}
      </div>
    )
  }

  return (
    <div style={{ minHeight:'100vh', background:'#030308', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Outfit',sans-serif", position:'relative', overflow:'hidden', padding:'32px 16px' }}>

      {/* Orbs */}
      <div style={{ position:'fixed', top:'-20%', left:'-10%', width:560, height:560, background:`radial-gradient(circle,${ac}14,transparent 70%)`, borderRadius:'50%', filter:'blur(60px)', pointerEvents:'none', transition:'background .6s', animation:'ph-orb 10s ease-in-out infinite alternate' }}/>
      <div style={{ position:'fixed', bottom:'-20%', right:'-10%', width:600, height:600, background:'radial-gradient(circle,rgba(124,58,237,.1),transparent 70%)', borderRadius:'50%', filter:'blur(70px)', pointerEvents:'none', animation:'ph-orb 13s ease-in-out infinite alternate-reverse' }}/>
      <div style={{ position:'fixed', inset:0, backgroundImage:'radial-gradient(rgba(255,255,255,.04) 1px,transparent 1px)', backgroundSize:'28px 28px', pointerEvents:'none' }}/>

      <div style={{ width:'100%', maxWidth:520, animation:'ph-fadeup .8s cubic-bezier(.16,1,.3,1) both' }}>

        {/* Header */}
        <div style={{ textAlign:'center', marginBottom:32 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:12, marginBottom:20 }}>
            <div style={{ width:42, height:42, borderRadius:13, background:'linear-gradient(135deg,#06b6d4,#7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 8px 26px rgba(6,182,212,.45)' }}>
              <span style={{ fontFamily:"'Playfair Display',serif", fontSize:20, color:'#fff', fontWeight:900 }}>P</span>
            </div>
            <span style={{ fontFamily:"'Playfair Display',serif", fontSize:22, color:'#e2e8f8' }}>PlaceHub</span>
          </div>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:32, color:'#e2e8f8', margin:'0 0 8px', letterSpacing:'-.01em' }}>Create your account</h1>
          <p style={{ fontSize:14, color:'#334155', margin:0 }}>Join thousands of students and recruiters</p>
        </div>

        {/* Stepper */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', marginBottom:32 }}>
          <StepDot n={1}/>
          <StepDot n={2}/>
        </div>

        {/* Card */}
        <div style={{ background:'rgba(17,17,40,.92)', border:'1px solid rgba(255,255,255,.1)', borderRadius:28, padding:40, backdropFilter:'blur(48px)', WebkitBackdropFilter:'blur(48px)', position:'relative', overflow:'hidden', boxShadow:'0 40px 100px rgba(0,0,0,.6)' }}>
          <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:`linear-gradient(90deg,transparent,${ac},transparent)`, opacity:.85 }}/>

          {error && (
            <div style={{ marginBottom:20, padding:'12px 16px', background:'rgba(239,68,68,.08)', border:'1px solid rgba(239,68,68,.28)', borderRadius:12, color:'#f87171', fontSize:13, display:'flex', gap:8, alignItems:'center', animation:'ph-fadeup .3s both' }}>
              <span>⚠</span>{error}
            </div>
          )}

          {/* ── Step 1 ── */}
          {step === 1 && (
            <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
              <div>
                <label style={{ display:'block', fontSize:10.5, fontWeight:700, color:'#475569', textTransform:'uppercase', letterSpacing:'.12em', marginBottom:10 }}>I am a…</label>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                  {ROLES.map(r => (
                    <button key={r.id} type="button" onClick={()=>setF(p=>({...p,role:r.id}))} style={{ padding:'18px 14px', borderRadius:15, cursor:'pointer', textAlign:'center', border:`1.5px solid ${f.role===r.id ? RC[r.id]+'66' : 'rgba(255,255,255,.07)'}`, background:f.role===r.id ? `${RC[r.id]}14` : 'rgba(255,255,255,.02)', transition:'all .28s', fontFamily:"'Outfit',sans-serif" }}>
                      <div style={{ fontSize:28, marginBottom:6 }}>{r.icon}</div>
                      <div style={{ fontSize:14, fontWeight:700, color:f.role===r.id ? RC[r.id] : '#e2e8f8', marginBottom:4 }}>{r.label}</div>
                      <div style={{ fontSize:11, color:'#334155' }}>{r.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <Field label="Full Name" required>
                <input style={INP_BASE} value={f.name} onChange={upd('name')} placeholder="Your full name" onFocus={focusStyle(ac)} onBlur={blurStyle}/>
              </Field>

              <Field label="Email Address" required>
                <input type="email" style={INP_BASE} value={f.email} onChange={upd('email')} placeholder="your@email.com" onFocus={focusStyle(ac)} onBlur={blurStyle}/>
              </Field>

              <Field label="Password" required>
                <div style={{ position:'relative' }}>
                  <input type={showP?'text':'password'} style={{ ...INP_BASE, paddingRight:48 }} value={f.password} onChange={upd('password')} placeholder="Min 6 characters" onFocus={focusStyle(ac)} onBlur={blurStyle}/>
                  <button type="button" onClick={()=>setShowP(!showP)} style={{ position:'absolute', right:14, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'#475569', cursor:'pointer', fontSize:15, padding:2 }}>
                    {showP?'🙈':'👁'}
                  </button>
                </div>
              </Field>

              <Field label="Confirm Password" required>
                <input type="password" style={INP_BASE} value={f.confirm} onChange={upd('confirm')} placeholder="Re-enter password" onFocus={focusStyle(ac)} onBlur={blurStyle}/>
              </Field>

              <button onClick={nextStep} style={{ width:'100%', padding:'15px', borderRadius:14, fontWeight:800, fontSize:15, background:`linear-gradient(135deg,${ac},#7c3aed)`, color:'#fff', border:'none', cursor:'pointer', boxShadow:`0 10px 32px ${ac}55`, fontFamily:"'Outfit',sans-serif", letterSpacing:'.04em', transition:'all .35s', marginTop:4 }}
                onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow=`0 18px 44px ${ac}77` }}
                onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow=`0 10px 32px ${ac}55` }}>
                Continue →
              </button>
            </div>
          )}

          {/* ── Step 2 ── */}
          {step === 2 && (
            <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
              <div style={{ padding:'14px 18px', background:`${ac}10`, border:`1px solid ${ac}33`, borderRadius:13, marginBottom:2 }}>
                <p style={{ margin:0, fontSize:13, color:'#94a3b8', fontWeight:600 }}>
                  {f.role==='student'
                    ? '🎓 Complete your student profile to get better job matches'
                    : '🏢 Company details — subject to admin approval before posting jobs'}
                </p>
              </div>

              {f.role === 'student' ? (
                <>
                  <Field label="Branch / Department" required>
                    <div style={{ position:'relative' }}>
                      <select style={{ ...INP_BASE, appearance:'none', cursor:'pointer', paddingRight:36 }} value={f.branch} onChange={upd('branch')} onFocus={focusStyle(ac)} onBlur={blurStyle}>
                        <option value="">Select your branch</option>
                        {BRANCHES.map(b=><option key={b}>{b}</option>)}
                      </select>
                      <span style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', color:'#334155', pointerEvents:'none', fontSize:11 }}>▾</span>
                    </div>
                  </Field>
                  <Field label="CGPA (out of 10)">
                    <input type="number" step=".1" min="0" max="10" style={INP_BASE} value={f.cgpa} onChange={upd('cgpa')} placeholder="e.g. 8.2" onFocus={focusStyle(ac)} onBlur={blurStyle}/>
                  </Field>
                  <Field label="Phone Number">
                    <input type="tel" style={INP_BASE} value={f.phone} onChange={upd('phone')} placeholder="+91 98765 43210" onFocus={focusStyle(ac)} onBlur={blurStyle}/>
                  </Field>
                </>
              ) : (
                <>
                  <Field label="Company Name" required>
                    <input style={INP_BASE} value={f.company} onChange={upd('company')} placeholder="e.g. Infosys, Google India" onFocus={focusStyle(ac)} onBlur={blurStyle}/>
                  </Field>
                  <Field label="Company Location">
                    <input style={INP_BASE} value={f.location} onChange={upd('location')} placeholder="e.g. Bangalore, Remote" onFocus={focusStyle(ac)} onBlur={blurStyle}/>
                  </Field>
                  <div style={{ padding:'12px 16px', background:'rgba(245,158,11,.07)', border:'1px solid rgba(245,158,11,.22)', borderRadius:12 }}>
                    <p style={{ margin:0, fontSize:12, color:'#fde68a', lineHeight:1.6 }}>
                      ⏳ Your account will be reviewed and approved by admin before you can post jobs.
                    </p>
                  </div>
                </>
              )}

              <div style={{ display:'flex', gap:12, marginTop:4 }}>
                <button onClick={()=>{ setStep(1); setError('') }} style={{ padding:'15px 24px', borderRadius:14, fontSize:14, fontWeight:700, background:'rgba(255,255,255,.04)', color:'#64748b', border:'1px solid rgba(255,255,255,.08)', cursor:'pointer', fontFamily:"'Outfit',sans-serif", transition:'all .2s' }}
                  onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,.09)'}
                  onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,.04)'}>
                  ← Back
                </button>
                <button onClick={submit} disabled={loading} style={{ flex:1, padding:'15px', borderRadius:14, fontWeight:800, fontSize:15, background:loading?`${ac}55`:`linear-gradient(135deg,${ac},#7c3aed)`, color:'#fff', border:'none', cursor:loading?'not-allowed':'pointer', boxShadow:`0 10px 32px ${ac}55`, fontFamily:"'Outfit',sans-serif", letterSpacing:'.04em', transition:'all .35s', display:'flex', alignItems:'center', justifyContent:'center', gap:10 }}
                  onMouseEnter={e=>{ if(!loading){ e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow=`0 18px 44px ${ac}77` }}}
                  onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow=`0 10px 32px ${ac}55` }}>
                  {loading
                    ? <><span style={{ width:17, height:17, border:'2px solid rgba(255,255,255,.3)', borderTopColor:'#fff', borderRadius:'50%', display:'inline-block', animation:'ph-spin .9s linear infinite' }}/>Creating…</>
                    : '🚀 Create Account'}
                </button>
              </div>
            </div>
          )}

          <p style={{ textAlign:'center', marginTop:24, fontSize:13, color:'#334155' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color:ac, fontWeight:700, textDecoration:'none' }}>Sign in →</Link>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes ph-fadeup { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes ph-orb    { from{transform:scale(1)} to{transform:scale(1.1) translateY(-20px)} }
        @keyframes ph-spin   { to{transform:rotate(360deg)} }
      `}</style>
    </div>
  )
}
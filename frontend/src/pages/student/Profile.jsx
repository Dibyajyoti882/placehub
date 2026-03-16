import { useState, useRef } from 'react'
import { useAuth } from '../../hooks/useAuth'
import Badge from '../../components/shared/Badge'
import api from '../../utils/api'

const BRANCHES = ['Computer Science','Information Technology','Electronics','Electrical','Mechanical','Civil','Chemical','Biotechnology','MBA','MCA','Other']
const INP = { width:'100%', background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.09)', borderRadius:13, color:'#e2e8f8', fontSize:14, padding:'13px 16px', outline:'none', fontFamily:"'Outfit',sans-serif", transition:'all .3s', boxSizing:'border-box' }
const onF = e => { e.target.style.borderColor='rgba(6,182,212,.65)'; e.target.style.background='rgba(6,182,212,.05)'; e.target.style.boxShadow='0 0 0 3px rgba(6,182,212,.12)' }
const onB = e => { e.target.style.borderColor='rgba(255,255,255,.09)'; e.target.style.background='rgba(255,255,255,.04)'; e.target.style.boxShadow='none' }

function Field({ label, children }) {
  return (
    <div>
      <label style={{ display:'block', fontSize:10.5, fontWeight:700, color:'#475569', textTransform:'uppercase', letterSpacing:'.12em', marginBottom:9, fontFamily:"'Outfit',sans-serif" }}>{label}</label>
      {children}
    </div>
  )
}
function ReadValue({ v }) {
  return <div style={{ padding:'13px 16px', background:'rgba(255,255,255,.02)', border:'1px solid rgba(255,255,255,.06)', borderRadius:13, fontSize:14, color:'#94a3b8', fontFamily:"'Outfit',sans-serif", minHeight:48 }}>{v||<span style={{ color:'#334155', fontStyle:'italic' }}>Not set</span>}</div>
}

export default function Profile() {
  const { user, updateUser } = useAuth()
  const fileRef = useRef(null)
  const [editing, setEditing] = useState(false)
  const [saving,  setSaving]  = useState(false)
  const [msg,     setMsg]     = useState({ type:'', text:'' })
  const [f, setF] = useState({ name:user?.name||'', phone:user?.phone||'', branch:user?.branch||'', cgpa:user?.cgpa||'', skills:user?.skills?.join(', ')||'' })
  const upd = k => e => setF(p=>({...p,[k]:e.target.value}))

  const save = async () => {
    setSaving(true); setMsg({ type:'', text:'' })
    try {
      const payload = { ...f, skills:f.skills.split(',').map(x=>x.trim()).filter(Boolean), cgpa:f.cgpa?Number(f.cgpa):undefined }
      const res = await api.put('/student/profile', payload)
      updateUser(res.data.user || payload)
      setEditing(false)
      setMsg({ type:'success', text:'Profile updated successfully!' })
      setTimeout(()=>setMsg({ type:'', text:'' }), 3000)
    } catch(e) { setMsg({ type:'error', text: e.response?.data?.message || 'Failed to save changes' }) }
    finally { setSaving(false) }
  }

  const cancel = () => { setF({ name:user?.name||'', phone:user?.phone||'', branch:user?.branch||'', cgpa:user?.cgpa||'', skills:user?.skills?.join(', ')||'' }); setEditing(false); setMsg({ type:'', text:'' }) }

  const uploadResume = async e => {
    const file = e.target.files?.[0]
    if (!file) return
    const fd = new FormData(); fd.append('resume', file)
    try {
      const res = await api.post('/student/resume', fd, { headers:{ 'Content-Type':'multipart/form-data' } })
      updateUser({ resumeUrl: res.data.url })
      setMsg({ type:'success', text:'Resume uploaded!' })
      setTimeout(()=>setMsg({ type:'', text:'' }), 3000)
    } catch(e) { setMsg({ type:'error', text:'Upload failed' }) }
  }

  const profilePct = (() => { let s=0; if(user?.name)s+=25; if(user?.phone)s+=20; if(user?.skills?.length)s+=25; if(user?.resumeUrl)s+=30; return s })()

  return (
    <div style={{ maxWidth:860, margin:'0 auto', padding:'36px 24px 60px', fontFamily:"'Outfit',sans-serif" }}>

      {/* Toast message */}
      {msg.text && (
        <div style={{ marginBottom:20, padding:'13px 18px', background:msg.type==='success'?'rgba(16,185,129,.08)':'rgba(239,68,68,.08)', border:`1px solid ${msg.type==='success'?'rgba(16,185,129,.28)':'rgba(239,68,68,.28)'}`, borderRadius:13, color:msg.type==='success'?'#6ee7b7':'#f87171', fontSize:13, display:'flex', alignItems:'center', gap:10, animation:'ph-fadeup .3s both' }}>
          <span>{msg.type==='success'?'✓':'⚠'}</span>{msg.text}
        </div>
      )}

      {/* Profile card */}
      <div style={{ background:'#111128', border:'1px solid rgba(255,255,255,.08)', borderRadius:26, overflow:'hidden' }}>
        {/* Cover */}
        <div style={{ height:130, background:'linear-gradient(135deg,#07071a,#0d0d24,#111128)', position:'relative', overflow:'hidden' }}>
          <div style={{ position:'absolute', top:'-30%', right:'5%', width:280, height:280, background:'radial-gradient(circle,rgba(6,182,212,.18),transparent 70%)', borderRadius:'50%', filter:'blur(40px)' }}/>
          <div style={{ position:'absolute', bottom:'-40%', left:'5%', width:220, height:220, background:'radial-gradient(circle,rgba(124,58,237,.15),transparent 70%)', borderRadius:'50%', filter:'blur(40px)' }}/>
          <div style={{ position:'absolute', inset:0, backgroundImage:'radial-gradient(rgba(255,255,255,.03) 1px,transparent 1px)', backgroundSize:'28px 28px' }}/>
        </div>

        {/* Avatar + info row */}
        <div style={{ padding:'0 32px 28px', marginTop:-48 }}>
          <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:16, marginBottom:28 }}>
            <div style={{ display:'flex', alignItems:'flex-end', gap:18 }}>
              <div style={{ width:90, height:90, borderRadius:22, background:'linear-gradient(135deg,#06b6d4,#7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:900, fontSize:38, boxShadow:'0 12px 36px rgba(6,182,212,.5)', border:'4px solid #0d0d24', position:'relative', overflow:'hidden', flexShrink:0 }}>
                {user?.name?.[0]?.toUpperCase()}
                <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(255,255,255,.2),transparent)' }}/>
              </div>
              <div style={{ paddingBottom:8 }}>
                <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:26, color:'#e2e8f8', margin:'0 0 6px', letterSpacing:'-.01em' }}>{user?.name}</h1>
                <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                  {user?.branch && <Badge label={user.branch} variant="violet"/>}
                  {user?.cgpa   && <span style={{ padding:'3px 10px', background:'rgba(16,185,129,.1)', border:'1px solid rgba(16,185,129,.25)', borderRadius:999, fontSize:10, fontWeight:800, color:'#6ee7b7' }}>CGPA {user.cgpa}</span>}
                </div>
              </div>
            </div>
            <div style={{ display:'flex', gap:10 }}>
              {editing ? (
                <>
                  <button onClick={cancel} style={{ padding:'10px 22px', borderRadius:12, fontSize:13, fontWeight:700, background:'rgba(255,255,255,.04)', color:'#64748b', border:'1px solid rgba(255,255,255,.08)', cursor:'pointer', fontFamily:"'Outfit',sans-serif", transition:'all .2s' }}>Cancel</button>
                  <button onClick={save} disabled={saving} style={{ padding:'10px 24px', borderRadius:12, fontSize:13, fontWeight:700, background:'linear-gradient(135deg,#06b6d4,#7c3aed)', color:'#fff', border:'none', cursor:saving?'not-allowed':'pointer', fontFamily:"'Outfit',sans-serif", boxShadow:'0 6px 20px rgba(6,182,212,.4)', transition:'all .25s', display:'flex', alignItems:'center', gap:8 }}>
                    {saving?<><span style={{ width:14, height:14, border:'2px solid rgba(255,255,255,.3)', borderTopColor:'#fff', borderRadius:'50%', display:'inline-block', animation:'ph-spin .9s linear infinite' }}/>Saving…</>:'Save Changes ✓'}
                  </button>
                </>
              ) : (
                <button onClick={()=>setEditing(true)} style={{ padding:'10px 24px', borderRadius:12, fontSize:13, fontWeight:700, background:'rgba(6,182,212,.1)', color:'#67e8f9', border:'1px solid rgba(6,182,212,.28)', cursor:'pointer', fontFamily:"'Outfit',sans-serif", transition:'all .22s' }}
                  onMouseEnter={e=>e.currentTarget.style.background='rgba(6,182,212,.2)'}
                  onMouseLeave={e=>e.currentTarget.style.background='rgba(6,182,212,.1)'}>
                  ✏ Edit Profile
                </button>
              )}
            </div>
          </div>

          {/* Profile strength bar */}
          <div style={{ marginBottom:30 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
              <span style={{ fontSize:11, fontWeight:700, color:'#475569', textTransform:'uppercase', letterSpacing:'.08em' }}>Profile Completeness</span>
              <span style={{ fontFamily:"'Playfair Display',serif", fontSize:18, color:profilePct<60?'#f87171':profilePct<80?'#fde68a':'#6ee7b7' }}>{profilePct}%</span>
            </div>
            <div style={{ height:6, background:'rgba(255,255,255,.06)', borderRadius:999, overflow:'hidden' }}>
              <div style={{ height:'100%', width:`${profilePct}%`, background:'linear-gradient(90deg,#06b6d4,#7c3aed)', borderRadius:999, transition:'width 1.2s ease' }}/>
            </div>
          </div>

          {/* Fields grid */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:18 }} className="ph-pg">
            <Field label="Full Name">
              {editing ? <input style={INP} value={f.name} onChange={upd('name')} placeholder="Your full name" onFocus={onF} onBlur={onB}/> : <ReadValue v={user?.name}/>}
            </Field>
            <Field label="Email Address">
              <ReadValue v={user?.email}/> {/* always readonly */}
            </Field>
            <Field label="Phone Number">
              {editing ? <input style={INP} value={f.phone} onChange={upd('phone')} placeholder="+91 98765 43210" onFocus={onF} onBlur={onB}/> : <ReadValue v={user?.phone}/>}
            </Field>
            <Field label="CGPA (out of 10)">
              {editing ? <input type="number" step=".1" min="0" max="10" style={INP} value={f.cgpa} onChange={upd('cgpa')} placeholder="e.g. 8.2" onFocus={onF} onBlur={onB}/> : <ReadValue v={user?.cgpa}/>}
            </Field>
            <div style={{ gridColumn:'1/-1' }}>
              <Field label="Branch / Department">
                {editing
                  ? <div style={{ position:'relative' }}>
                      <select style={{ ...INP, appearance:'none', cursor:'pointer', paddingRight:36 }} value={f.branch} onChange={upd('branch')} onFocus={onF} onBlur={onB}>
                        <option value="">Select branch</option>
                        {BRANCHES.map(b=><option key={b}>{b}</option>)}
                      </select>
                      <span style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', color:'#334155', pointerEvents:'none', fontSize:11 }}>▾</span>
                    </div>
                  : <ReadValue v={user?.branch}/>
                }
              </Field>
            </div>
            <div style={{ gridColumn:'1/-1' }}>
              <Field label="Skills (comma separated)">
                {editing ? <input style={INP} value={f.skills} onChange={upd('skills')} placeholder="React, Node.js, Python…" onFocus={onF} onBlur={onB}/> : (
                  user?.skills?.length
                    ? <div style={{ display:'flex', flexWrap:'wrap', gap:7, padding:'10px 0' }}>
                        {user.skills.map(s=><span key={s} style={{ padding:'4px 12px', background:'rgba(6,182,212,.1)', border:'1px solid rgba(6,182,212,.22)', borderRadius:7, fontSize:12, color:'#67e8f9', fontWeight:600 }}>{s}</span>)}
                      </div>
                    : <ReadValue v={null}/>
                )}
              </Field>
            </div>
          </div>
        </div>
      </div>

      {/* Resume section */}
      <div style={{ marginTop:20, background:'#111128', border:'1px solid rgba(255,255,255,.07)', borderRadius:22, padding:26 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:14 }}>
          <div style={{ display:'flex', alignItems:'center', gap:14 }}>
            <div style={{ width:48, height:48, borderRadius:14, background:'rgba(6,182,212,.12)', border:'1px solid rgba(6,182,212,.25)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>📄</div>
            <div>
              <div style={{ fontWeight:700, fontSize:15, color:'#e2e8f8' }}>Resume</div>
              <div style={{ fontSize:12, color:user?.resumeUrl?'#6ee7b7':'#475569', marginTop:2 }}>
                {user?.resumeUrl ? '✓ Resume uploaded' : 'No resume uploaded yet'}
              </div>
            </div>
          </div>
          <div style={{ display:'flex', gap:10 }}>
            {user?.resumeUrl && (
              <a href={user.resumeUrl} target="_blank" rel="noreferrer" style={{ padding:'10px 20px', borderRadius:11, fontSize:13, fontWeight:700, background:'rgba(16,185,129,.1)', color:'#6ee7b7', border:'1px solid rgba(16,185,129,.28)', textDecoration:'none', transition:'all .22s' }}
                onMouseEnter={e=>e.currentTarget.style.background='rgba(16,185,129,.2)'}
                onMouseLeave={e=>e.currentTarget.style.background='rgba(16,185,129,.1)'}>
                View Resume
              </a>
            )}
            <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" onChange={uploadResume} style={{ display:'none' }}/>
            <button onClick={()=>fileRef.current?.click()} style={{ padding:'10px 20px', borderRadius:11, fontSize:13, fontWeight:700, background:'linear-gradient(135deg,#06b6d4,#7c3aed)', color:'#fff', border:'none', cursor:'pointer', fontFamily:"'Outfit',sans-serif", boxShadow:'0 6px 20px rgba(6,182,212,.4)', transition:'all .25s' }}
              onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 12px 30px rgba(6,182,212,.6)' }}
              onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 6px 20px rgba(6,182,212,.4)' }}>
              {user?.resumeUrl ? '↑ Update' : '↑ Upload'} Resume
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:640px){ .ph-pg{grid-template-columns:1fr!important} }
        @keyframes ph-fadeup { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes ph-spin   { to{transform:rotate(360deg)} }
      `}</style>
    </div>
  )
}
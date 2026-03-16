import { useState } from 'react'
import api from '../../utils/api'

const DOMAINS   = ['Software','Data Science','AI/ML','Design','DevOps','Finance','Marketing','Operations','Other']
const LOCATIONS = ['Bangalore','Hyderabad','Mumbai','Chennai','Pune','Delhi NCR','Remote','Other']

const INP = { width:'100%', background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.09)', borderRadius:13, color:'#e2e8f8', fontSize:14, padding:'13px 16px', outline:'none', fontFamily:"'Outfit',sans-serif", transition:'all .3s', boxSizing:'border-box' }
const onF = e => { e.target.style.borderColor='rgba(6,182,212,.65)'; e.target.style.background='rgba(6,182,212,.05)'; e.target.style.boxShadow='0 0 0 3px rgba(6,182,212,.12)' }
const onB = e => { e.target.style.borderColor='rgba(255,255,255,.09)'; e.target.style.background='rgba(255,255,255,.04)'; e.target.style.boxShadow='none' }

function Field({ label, required, children }) {
  return (
    <div>
      <label style={{ display:'block', fontSize:10.5, fontWeight:700, color:'#475569', textTransform:'uppercase', letterSpacing:'.12em', marginBottom:9, fontFamily:"'Outfit',sans-serif" }}>
        {label}{required&&<span style={{ color:'#ec4899', marginLeft:3 }}>*</span>}
      </label>
      {children}
    </div>
  )
}

export default function JobPostForm({ onSuccess, onCancel }) {
  const [loading, setLoad] = useState(false)
  const [error,   setError] = useState('')
  const [f, setF] = useState({ title:'', domain:'', location:'', package:'', type:'Full-Time', skills:'', description:'', lastDate:'', minCGPA:'', openings:1 })
  const upd = k => e => setF(p=>({...p,[k]:e.target.value}))

  const submit = async () => {
    if (!f.title||!f.domain||!f.location||!f.package||!f.description||!f.lastDate) { setError('Please fill all required fields'); return }
    setLoad(true); setError('')
    try {
      const res = await api.post('/jobs',{ ...f, skills:f.skills.split(',').map(x=>x.trim()).filter(Boolean), openings:Number(f.openings) })
      onSuccess?.(res.data)
    } catch(e) { setError(e.response?.data?.message||'Failed to post job') }
    finally { setLoad(false) }
  }

  return (
    <div style={{ fontFamily:"'Outfit',sans-serif" }}>
      {error && <div style={{ marginBottom:20, padding:'12px 16px', background:'rgba(239,68,68,.08)', border:'1px solid rgba(239,68,68,.25)', borderRadius:12, color:'#f87171', fontSize:13 }}>⚠ {error}</div>}

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:18, marginBottom:18 }}>

        <div style={{ gridColumn:'1/-1' }}>
          <Field label="Job Title" required>
            <input style={INP} value={f.title} onChange={upd('title')} placeholder="e.g. Software Engineer – Backend" onFocus={onF} onBlur={onB}/>
          </Field>
        </div>

        <Field label="Domain" required>
          <div style={{ position:'relative' }}>
            <select style={{ ...INP, appearance:'none', cursor:'pointer', paddingRight:36 }} value={f.domain} onChange={upd('domain')} onFocus={onF} onBlur={onB}>
              <option value="">Select domain</option>
              {DOMAINS.map(d=><option key={d}>{d}</option>)}
            </select>
            <span style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', color:'#334155', pointerEvents:'none', fontSize:11 }}>▾</span>
          </div>
        </Field>

        <Field label="Location" required>
          <div style={{ position:'relative' }}>
            <select style={{ ...INP, appearance:'none', cursor:'pointer', paddingRight:36 }} value={f.location} onChange={upd('location')} onFocus={onF} onBlur={onB}>
              <option value="">Select location</option>
              {LOCATIONS.map(l=><option key={l}>{l}</option>)}
            </select>
            <span style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', color:'#334155', pointerEvents:'none', fontSize:11 }}>▾</span>
          </div>
        </Field>

        <Field label="Job Type" required>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
            {[['Full-Time','💼'],['Internship','🎓']].map(([t,ic])=>(
              <button key={t} type="button" onClick={()=>setF(p=>({...p,type:t}))} style={{ padding:'11px', borderRadius:12, fontSize:13, fontWeight:700, cursor:'pointer', border:`1.5px solid ${f.type===t?'rgba(6,182,212,.6)':'rgba(255,255,255,.08)'}`, background:f.type===t?'rgba(6,182,212,.12)':'rgba(255,255,255,.02)', color:f.type===t?'#67e8f9':'#475569', transition:'all .25s', fontFamily:"'Outfit',sans-serif" }}>
                {ic} {t}
              </button>
            ))}
          </div>
        </Field>

        <Field label="Salary / Package" required>
          <input style={INP} value={f.package} onChange={upd('package')} placeholder="e.g. 12 LPA or ₹25K/mo" onFocus={onF} onBlur={onB}/>
        </Field>

        <Field label="No. of Openings">
          <input style={INP} type="number" min="1" value={f.openings} onChange={upd('openings')} placeholder="1" onFocus={onF} onBlur={onB}/>
        </Field>

        <Field label="Min CGPA (optional)">
          <input style={INP} type="number" step=".1" min="0" max="10" value={f.minCGPA} onChange={upd('minCGPA')} placeholder="e.g. 6.5" onFocus={onF} onBlur={onB}/>
        </Field>

        <Field label="Application Deadline" required>
          <input style={INP} type="date" value={f.lastDate} onChange={upd('lastDate')} onFocus={onF} onBlur={onB}/>
        </Field>

        <div style={{ gridColumn:'1/-1' }}>
          <Field label="Required Skills">
            <input style={INP} value={f.skills} onChange={upd('skills')} placeholder="React, Node.js, Python… (comma separated)" onFocus={onF} onBlur={onB}/>
          </Field>
        </div>

        <div style={{ gridColumn:'1/-1' }}>
          <Field label="Job Description" required>
            <textarea style={{ ...INP, resize:'vertical', lineHeight:1.75, minHeight:130 }} value={f.description} onChange={upd('description')} placeholder="Role, responsibilities, tech stack, perks, eligibility…" onFocus={onF} onBlur={onB}/>
          </Field>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display:'flex', gap:12 }}>
        <button onClick={submit} disabled={loading} style={{ flex:1, padding:'15px', borderRadius:14, fontWeight:800, fontSize:15, background:'linear-gradient(135deg,#06b6d4,#7c3aed)', color:'#fff', border:'none', cursor:loading?'not-allowed':'pointer', opacity:loading?.65:1, boxShadow:'0 8px 28px rgba(6,182,212,.4)', fontFamily:"'Outfit',sans-serif", letterSpacing:'.03em', transition:'all .3s', display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}
          onMouseEnter={e=>{ if(!loading){ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 14px 38px rgba(6,182,212,.6)' }}}
          onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 8px 28px rgba(6,182,212,.4)' }}>
          {loading
            ? <><span style={{ width:17, height:17, border:'2px solid rgba(255,255,255,.3)', borderTopColor:'#fff', borderRadius:'50%', display:'inline-block', animation:'ph-spin .9s linear infinite' }}/>Posting…</>
            : '🚀 Post Job'}
        </button>
        {onCancel && (
          <button onClick={onCancel} style={{ padding:'15px 24px', borderRadius:14, fontSize:14, fontWeight:700, background:'rgba(255,255,255,.04)', color:'#64748b', border:'1px solid rgba(255,255,255,.08)', cursor:'pointer', fontFamily:"'Outfit',sans-serif", transition:'all .2s' }}
            onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,.09)'}
            onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,.04)'}>
            Cancel
          </button>
        )}
      </div>
      <style>{`@keyframes ph-spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )
}
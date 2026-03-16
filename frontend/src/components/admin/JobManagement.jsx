import { useState } from 'react'
import Badge from '../shared/Badge'
import EmptyState from '../shared/EmptyState'
import api from '../../utils/api'

const COLORS = ['#06b6d4','#7c3aed','#ec4899','#10b981','#f59e0b','#4f46e5','#ef4444','#14b8a6']
const gc  = n => COLORS[(n?.charCodeAt(0)||65) % COLORS.length]
const fdt = d => d ? new Date(d).toLocaleDateString('en-IN',{ day:'2-digit', month:'short', year:'numeric' }) : 'N/A'

export default function JobManagement({ jobs: init=[], onUpdate }) {
  const [jobs,   setJobs]   = useState(init)
  const [busy,   setBusy]   = useState({})
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const flagged   = jobs.filter(j=>j.flagged)
  const unflagged = jobs.filter(j=>!j.flagged)
  const shown     = jobs.filter(j=>{
    const q  = search.toLowerCase()
    const ms = !q||j.title?.toLowerCase().includes(q)||j.recruiter?.companyName?.toLowerCase().includes(q)||j.location?.toLowerCase().includes(q)
    const mf = filter==='all'||(filter==='flagged'&&j.flagged)||(filter==='active'&&!j.flagged)
    return ms&&mf
  })

  const doFlag = async id => {
    setBusy(b=>({...b,[id]:'flag'}))
    try { await api.put('/admin/flag-job/'+id); setJobs(l=>l.map(j=>j._id===id?{...j,flagged:!j.flagged}:j)); onUpdate?.() }
    catch(e){ console.error(e) }
    finally { setBusy(b=>({...b,[id]:null})) }
  }
  const doRemove = async id => {
    if (!window.confirm('Remove this job permanently?')) return
    setBusy(b=>({...b,[id]:'remove'}))
    try { await api.delete('/admin/job/'+id); setJobs(l=>l.filter(j=>j._id!==id)); onUpdate?.() }
    catch(e){ console.error(e) }
    finally { setBusy(b=>({...b,[id]:null})) }
  }

  return (
    <div style={{ fontFamily:"'Outfit',sans-serif" }}>
      {/* Controls */}
      <div style={{ display:'flex', gap:10, marginBottom:18, flexWrap:'wrap', alignItems:'center' }}>
        {[['all','All Jobs',jobs.length],['active','Active',unflagged.length],['flagged','Flagged',flagged.length]].map(([val,label,count])=>(
          <button key={val} onClick={()=>setFilter(val)} style={{ padding:'8px 18px', borderRadius:10, fontSize:13, fontWeight:700, cursor:'pointer', border:`1px solid ${filter===val?'rgba(6,182,212,.4)':'rgba(255,255,255,.08)'}`, background:filter===val?'rgba(6,182,212,.12)':'rgba(255,255,255,.03)', color:filter===val?'#67e8f9':'#475569', fontFamily:"'Outfit',sans-serif", transition:'all .22s' }}>
            {label} <span style={{ marginLeft:6, padding:'1px 8px', background:'rgba(255,255,255,.08)', borderRadius:999, fontSize:11 }}>{count}</span>
          </button>
        ))}
        <div style={{ flex:1, minWidth:200, position:'relative', marginLeft:'auto' }}>
          <span style={{ position:'absolute', left:13, top:'50%', transform:'translateY(-50%)', color:'#334155', fontSize:13 }}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search jobs…" style={{ width:'100%', background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.09)', borderRadius:11, color:'#e2e8f8', fontSize:13, padding:'9px 14px 9px 38px', outline:'none', fontFamily:"'Outfit',sans-serif", transition:'border-color .2s', boxSizing:'border-box' }}
            onFocus={e=>e.target.style.borderColor='rgba(6,182,212,.55)'}
            onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.09)'}/>
        </div>
      </div>

      {/* Flagged banner */}
      {flagged.length>0 && filter!=='active' && (
        <div style={{ marginBottom:14, padding:'12px 18px', background:'rgba(239,68,68,.07)', border:'1px solid rgba(239,68,68,.22)', borderRadius:13, display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontSize:18 }}>🚩</span>
          <span style={{ fontSize:13, color:'#fca5a5', fontWeight:600 }}>{flagged.length} job{flagged.length>1?'s':''} flagged for review</span>
        </div>
      )}

      {!shown.length
        ? <EmptyState icon="💼" title="No jobs found" sub="Try adjusting your search or filter"/>
        : (
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {shown.map((job,i)=>{
              const co = gc(job.recruiter?.companyName||'')
              const bs = !!busy[job._id]
              return (
                <div key={job._id} style={{ padding:20, borderRadius:16, display:'flex', alignItems:'center', gap:14, flexWrap:'wrap', background:job.flagged?'rgba(239,68,68,.04)':'rgba(255,255,255,.02)', border:`1px solid ${job.flagged?'rgba(239,68,68,.22)':'rgba(255,255,255,.07)'}`, transition:'all .25s', animation:`ph-fadeup .5s ${i*.04}s both` }}
                  onMouseEnter={e=>{ e.currentTarget.style.borderColor=job.flagged?'rgba(239,68,68,.38)':co+'44'; e.currentTarget.style.transform='translateX(3px)' }}
                  onMouseLeave={e=>{ e.currentTarget.style.borderColor=job.flagged?'rgba(239,68,68,.22)':'rgba(255,255,255,.07)'; e.currentTarget.style.transform='none' }}>

                  {/* Company logo */}
                  <div style={{ width:46, height:46, borderRadius:13, background:co, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:900, fontSize:18, flexShrink:0, boxShadow:`0 6px 16px ${co}55`, position:'relative', overflow:'hidden' }}>
                    {(job.recruiter?.companyName||'C')[0].toUpperCase()}
                    <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(255,255,255,.18),transparent)' }}/>
                  </div>

                  {/* Info */}
                  <div style={{ flex:1, minWidth:130 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
                      <span style={{ fontWeight:700, fontSize:15, color:'#e2e8f8' }}>{job.title}</span>
                      {job.flagged && <Badge label="Flagged" variant="red"/>}
                    </div>
                    <div style={{ fontSize:12, color:'#475569', marginTop:2 }}>{job.recruiter?.companyName} · {job.location} · {job.package}</div>
                    <div style={{ display:'flex', gap:8, marginTop:5, flexWrap:'wrap', alignItems:'center' }}>
                      <Badge label={job.type||'Full-Time'}/>
                      <span style={{ fontSize:11, color:'#1e293b' }}>Deadline {fdt(job.lastDate)}</span>
                      {job.domain && <span style={{ fontSize:11, color:'#334155' }}>🏷 {job.domain}</span>}
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display:'flex', gap:8, flexShrink:0 }}>
                    <button disabled={bs} onClick={()=>doFlag(job._id)} style={{ padding:'8px 16px', borderRadius:10, fontSize:12, fontWeight:700, background:job.flagged?'rgba(245,158,11,.1)':'rgba(239,68,68,.1)', color:job.flagged?'#fde68a':'#f87171', border:`1px solid ${job.flagged?'rgba(245,158,11,.28)':'rgba(239,68,68,.28)'}`, cursor:bs?'not-allowed':'pointer', opacity:bs?.65:1, fontFamily:"'Outfit',sans-serif", transition:'all .22s' }}
                      onMouseEnter={e=>{ if(!bs) e.currentTarget.style.opacity='.8' }}
                      onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
                      {busy[job._id]==='flag'?'…':job.flagged?'✓ Unflag':'🚩 Flag'}
                    </button>
                    <button disabled={bs} onClick={()=>doRemove(job._id)} style={{ padding:'8px 16px', borderRadius:10, fontSize:12, fontWeight:700, background:'rgba(239,68,68,.1)', color:'#f87171', border:'1px solid rgba(239,68,68,.28)', cursor:bs?'not-allowed':'pointer', opacity:bs?.65:1, fontFamily:"'Outfit',sans-serif", transition:'all .22s' }}
                      onMouseEnter={e=>{ if(!bs) e.currentTarget.style.background='rgba(239,68,68,.22)' }}
                      onMouseLeave={e=>e.currentTarget.style.background='rgba(239,68,68,.1)'}>
                      {busy[job._id]==='remove'?'…':'Remove'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )
      }
      <style>{`@keyframes ph-fadeup{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  )
}
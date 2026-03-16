import { useState } from 'react'
import Badge from '../shared/Badge'
import EmptyState from '../shared/EmptyState'
import api from '../../utils/api'

const COLORS = ['#06b6d4','#7c3aed','#ec4899','#10b981','#f59e0b','#4f46e5']
const gc  = n => COLORS[(n?.charCodeAt(0)||65) % COLORS.length]
const fdt = d => d ? new Date(d).toLocaleDateString('en-IN',{ day:'2-digit', month:'short', year:'numeric' }) : ''

export default function RecruiterApproval({ recruiters: init=[], onUpdate }) {
  const [list,   setList]   = useState(init)
  const [busy,   setBusy]   = useState({})
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const pending  = list.filter(r=>!r.isApproved)
  const approved = list.filter(r=> r.isApproved)
  const shown    = list.filter(r=>{
    const q = search.toLowerCase()
    const ms = !q||r.name?.toLowerCase().includes(q)||r.companyName?.toLowerCase().includes(q)||r.email?.toLowerCase().includes(q)
    const mf = filter==='all'||(filter==='pending'&&!r.isApproved)||(filter==='approved'&&r.isApproved)
    return ms&&mf
  })

  const doApprove = async id => {
    setBusy(b=>({...b,[id]:'approving'}))
    try { await api.put('/admin/approve-recruiter/'+id); setList(l=>l.map(r=>r._id===id?{...r,isApproved:true}:r)); onUpdate?.() }
    catch(e){ console.error(e) }
    finally { setBusy(b=>({...b,[id]:null})) }
  }
  const doRemove = async id => {
    if (!window.confirm('Remove this recruiter permanently?')) return
    setBusy(b=>({...b,[id]:'removing'}))
    try { await api.delete('/admin/user/'+id); setList(l=>l.filter(r=>r._id!==id)); onUpdate?.() }
    catch(e){ console.error(e) }
    finally { setBusy(b=>({...b,[id]:null})) }
  }

  const tabBtn = (val,label,count) => (
    <button key={val} onClick={()=>setFilter(val)} style={{ padding:'8px 18px', borderRadius:10, fontSize:13, fontWeight:700, cursor:'pointer', border:`1px solid ${filter===val?'rgba(6,182,212,.4)':'rgba(255,255,255,.08)'}`, background:filter===val?'rgba(6,182,212,.12)':'rgba(255,255,255,.03)', color:filter===val?'#67e8f9':'#475569', fontFamily:"'Outfit',sans-serif", transition:'all .22s' }}>
      {label} <span style={{ marginLeft:6, padding:'1px 8px', background:'rgba(255,255,255,.08)', borderRadius:999, fontSize:11 }}>{count}</span>
    </button>
  )

  return (
    <div style={{ fontFamily:"'Outfit',sans-serif" }}>
      {/* Controls */}
      <div style={{ display:'flex', gap:10, marginBottom:18, flexWrap:'wrap', alignItems:'center' }}>
        {[['all','All',list.length],['pending','Pending',pending.length],['approved','Approved',approved.length]].map(([v,l,c])=>tabBtn(v,l,c))}
        <div style={{ flex:1, minWidth:200, position:'relative', marginLeft:'auto' }}>
          <span style={{ position:'absolute', left:13, top:'50%', transform:'translateY(-50%)', color:'#334155', fontSize:13 }}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search recruiters…" style={{ width:'100%', background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.09)', borderRadius:11, color:'#e2e8f8', fontSize:13, padding:'9px 14px 9px 38px', outline:'none', fontFamily:"'Outfit',sans-serif", transition:'border-color .2s', boxSizing:'border-box' }}
            onFocus={e=>e.target.style.borderColor='rgba(6,182,212,.55)'}
            onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.09)'}/>
        </div>
      </div>

      {/* Pending banner */}
      {pending.length>0 && filter!=='approved' && (
        <div style={{ marginBottom:14, padding:'12px 18px', background:'rgba(245,158,11,.07)', border:'1px solid rgba(245,158,11,.22)', borderRadius:13, display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontSize:18 }}>⏳</span>
          <span style={{ fontSize:13, color:'#fde68a', fontWeight:600 }}>{pending.length} recruiter{pending.length>1?'s':''} awaiting approval</span>
        </div>
      )}

      {!shown.length
        ? <EmptyState icon="🏢" title="No recruiters found" sub="Try adjusting your search or filter"/>
        : (
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {shown.map((r,i)=>{
              const co = gc(r.name||'')
              const bs = !!busy[r._id]
              return (
                <div key={r._id} style={{ padding:20, borderRadius:16, display:'flex', alignItems:'center', gap:14, flexWrap:'wrap', background:r.isApproved?'rgba(16,185,129,.04)':'rgba(245,158,11,.05)', border:`1px solid ${r.isApproved?'rgba(16,185,129,.16)':'rgba(245,158,11,.18)'}`, transition:'all .25s', animation:`ph-fadeup .5s ${i*.04}s both` }}
                  onMouseEnter={e=>e.currentTarget.style.transform='translateX(3px)'}
                  onMouseLeave={e=>e.currentTarget.style.transform='none'}>
                  <div style={{ width:46, height:46, borderRadius:13, background:`linear-gradient(135deg,${co},${co}88)`, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:900, fontSize:19, flexShrink:0, boxShadow:`0 6px 18px ${co}55` }}>{r.name?.[0]?.toUpperCase()}</div>
                  <div style={{ flex:1, minWidth:130 }}>
                    <div style={{ fontWeight:700, fontSize:15, color:'#e2e8f8' }}>{r.name}</div>
                    <div style={{ fontSize:12, color:'#475569', marginTop:2 }}>
                      {r.companyName&&<span style={{ marginRight:10 }}>🏢 {r.companyName}</span>}
                      {r.location&&<span>📍 {r.location}</span>}
                    </div>
                    <div style={{ fontSize:11, color:'#334155', marginTop:3 }}>✉ {r.email}{r.createdAt&&<span style={{ marginLeft:10 }}>Joined {fdt(r.createdAt)}</span>}</div>
                  </div>
                  <Badge label={r.isApproved?'Approved':'Pending'} dot/>
                  <div style={{ display:'flex', gap:8, flexShrink:0 }}>
                    {!r.isApproved && (
                      <button disabled={bs} onClick={()=>doApprove(r._id)} style={{ padding:'8px 18px', borderRadius:10, fontSize:13, fontWeight:700, background:'linear-gradient(135deg,#10b981,#059669)', color:'#fff', border:'none', cursor:bs?'not-allowed':'pointer', opacity:bs?.65:1, boxShadow:'0 6px 20px rgba(16,185,129,.4)', fontFamily:"'Outfit',sans-serif", transition:'all .25s' }}
                        onMouseEnter={e=>{ if(!bs) e.currentTarget.style.transform='translateY(-2px)' }}
                        onMouseLeave={e=>e.currentTarget.style.transform='none'}>
                        {busy[r._id]==='approving'?'…':'✓ Approve'}
                      </button>
                    )}
                    <button disabled={bs} onClick={()=>doRemove(r._id)} style={{ padding:'8px 16px', borderRadius:10, fontSize:13, fontWeight:700, background:'rgba(239,68,68,.1)', color:'#f87171', border:'1px solid rgba(239,68,68,.28)', cursor:bs?'not-allowed':'pointer', opacity:bs?.65:1, fontFamily:"'Outfit',sans-serif", transition:'all .22s' }}
                      onMouseEnter={e=>{ if(!bs) e.currentTarget.style.background='rgba(239,68,68,.22)' }}
                      onMouseLeave={e=>e.currentTarget.style.background='rgba(239,68,68,.1)'}>
                      {busy[r._id]==='removing'?'…':'Remove'}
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
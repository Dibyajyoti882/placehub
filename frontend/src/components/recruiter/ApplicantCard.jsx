import { useState } from 'react'
import Badge from '../shared/Badge'
import api from '../../utils/api'

const COLORS = ['#06b6d4','#7c3aed','#ec4899','#10b981','#f59e0b','#4f46e5','#ef4444','#14b8a6']
const gc  = n => COLORS[(n?.charCodeAt(0)||65) % COLORS.length]
const fdt = d => d ? new Date(d).toLocaleDateString('en-IN',{ day:'2-digit', month:'short', year:'numeric' }) : 'N/A'

const ACTIONS = [
  { label:'Shortlist', status:'Shortlisted', color:'#f59e0b', bg:'rgba(245,158,11,.12)',  border:'rgba(245,158,11,.3)'  },
  { label:'Select',    status:'Selected',    color:'#10b981', bg:'rgba(16,185,129,.12)',  border:'rgba(16,185,129,.3)'  },
  { label:'Reject',    status:'Rejected',    color:'#ef4444', bg:'rgba(239,68,68,.12)',   border:'rgba(239,68,68,.3)'   },
]

export default function ApplicantCard({ app, onStatusChange }) {
  const [status,  setStatus]  = useState(app.status||'Applied')
  const [loading, setLoading] = useState(false)
  const [expand,  setExpand]  = useState(false)
  const co = gc(app.student?.name||'')

  const changeStatus = async newStatus => {
    if (status===newStatus) return
    setLoading(true)
    try {
      await api.put(`/applications/${app._id}/status`,{ status:newStatus })
      setStatus(newStatus)
      onStatusChange?.(app._id, newStatus)
    } catch(e){ console.error(e) }
    finally { setLoading(false) }
  }

  return (
    <div style={{ background:'#111128', border:`1px solid ${status==='Rejected'?'rgba(239,68,68,.2)':status==='Selected'?'rgba(16,185,129,.2)':'rgba(255,255,255,.07)'}`, borderRadius:18, overflow:'hidden', transition:'border-color .3s', fontFamily:"'Outfit',sans-serif", animation:'ph-fadeup .6s cubic-bezier(.16,1,.3,1) both' }}>

      {/* Main row */}
      <div style={{ padding:'18px 20px', display:'flex', alignItems:'center', gap:14, flexWrap:'wrap' }}>

        {/* Avatar */}
        <div style={{ width:48, height:48, borderRadius:14, background:`linear-gradient(135deg,${co},${co}88)`, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:900, fontSize:20, flexShrink:0, boxShadow:`0 8px 20px ${co}55`, position:'relative', overflow:'hidden' }}>
          {app.student?.name?.[0]?.toUpperCase()}
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(255,255,255,.18),transparent)' }}/>
        </div>

        {/* Info */}
        <div style={{ flex:1, minWidth:150 }}>
          <div style={{ fontWeight:700, fontSize:15, color:'#e2e8f8' }}>{app.student?.name}</div>
          <div style={{ fontSize:12, color:'#475569', marginTop:2 }}>{app.student?.email}</div>
          <div style={{ display:'flex', gap:8, marginTop:6, flexWrap:'wrap', alignItems:'center' }}>
            {app.student?.branch && <Badge label={app.student.branch} variant="violet"/>}
            {app.student?.cgpa   && <span style={{ fontSize:11, fontWeight:700, color:'#6ee7b7', background:'rgba(16,185,129,.1)', border:'1px solid rgba(16,185,129,.25)', padding:'2px 8px', borderRadius:6 }}>CGPA {app.student.cgpa}</span>}
            <span style={{ fontSize:11, color:'#1e293b' }}>Applied {fdt(app.createdAt)}</span>
          </div>
        </div>

        <Badge label={status} dot/>

        {/* Action buttons */}
        <div style={{ display:'flex', gap:6, alignItems:'center', flexWrap:'wrap', flexShrink:0 }}>
          {ACTIONS.map(a=>(
            <button key={a.status} disabled={loading} onClick={()=>changeStatus(a.status)} style={{ padding:'7px 14px', borderRadius:9, fontSize:12, fontWeight:700, border:`1px solid ${status===a.status?a.border:'rgba(255,255,255,.08)'}`, background:status===a.status?a.bg:'rgba(255,255,255,.03)', color:status===a.status?a.color:'#475569', cursor:loading?'not-allowed':'pointer', transition:'all .22s', fontFamily:"'Outfit',sans-serif" }}
              onMouseEnter={e=>{ if(status!==a.status&&!loading){ e.currentTarget.style.background=a.bg; e.currentTarget.style.color=a.color; e.currentTarget.style.borderColor=a.border }}}
              onMouseLeave={e=>{ if(status!==a.status){ e.currentTarget.style.background='rgba(255,255,255,.03)'; e.currentTarget.style.color='#475569'; e.currentTarget.style.borderColor='rgba(255,255,255,.08)' }}}>
              {loading&&status===a.status?'…':a.label}
            </button>
          ))}
          {app.student?.resumeUrl && (
            <a href={app.student.resumeUrl} target="_blank" rel="noreferrer" style={{ padding:'7px 14px', borderRadius:9, fontSize:12, fontWeight:700, background:'rgba(6,182,212,.1)', color:'#67e8f9', border:'1px solid rgba(6,182,212,.28)', textDecoration:'none', transition:'all .22s' }}
              onMouseEnter={e=>e.currentTarget.style.background='rgba(6,182,212,.2)'}
              onMouseLeave={e=>e.currentTarget.style.background='rgba(6,182,212,.1)'}>
              📄 Resume
            </a>
          )}
          <button onClick={()=>setExpand(!expand)} style={{ width:30, height:30, borderRadius:8, background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.07)', cursor:'pointer', color:'#475569', fontSize:13, display:'flex', alignItems:'center', justifyContent:'center', transition:'all .2s' }}
            onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,.09)'}
            onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,.04)'}>
            {expand?'▲':'▼'}
          </button>
        </div>
      </div>

      {/* Expanded details */}
      {expand && (
        <div style={{ borderTop:'1px solid rgba(255,255,255,.05)', padding:'16px 20px', background:'rgba(255,255,255,.015)', display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(175px,1fr))', gap:14 }}>
          {[['📱 Phone',app.student?.phone||'—'],['🎓 Branch',app.student?.branch||'—'],['📊 CGPA',app.student?.cgpa||'—'],['🎯 Skills',app.student?.skills?.join(', ')||'—'],['🏫 College',app.student?.college||'—'],['📅 Grad Year',app.student?.yearOfGraduation||'—']].map(([k,v])=>(
            <div key={k}>
              <div style={{ fontSize:10, fontWeight:700, color:'#334155', letterSpacing:'.08em', textTransform:'uppercase', marginBottom:4 }}>{k}</div>
              <div style={{ fontSize:13, color:'#64748b', fontWeight:500 }}>{v}</div>
            </div>
          ))}
        </div>
      )}
      <style>{`@keyframes ph-fadeup{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  )
}
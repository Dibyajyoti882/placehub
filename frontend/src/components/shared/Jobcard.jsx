import { useState } from 'react'
import Badge from './Badge'

const COLORS = ['#06b6d4','#7c3aed','#ec4899','#10b981','#f59e0b','#4f46e5','#ef4444','#14b8a6']
const gc  = n  => COLORS[(n?.charCodeAt(0)||65) % COLORS.length]
const fdt = d  => d ? new Date(d).toLocaleDateString('en-IN',{ day:'2-digit', month:'short', year:'numeric' }) : 'N/A'

export default function JobCard({ job, applied=false, onApply, showActions=true, compact=false }) {
  const [h, setH] = useState(false)
  const co = gc(job.recruiter?.companyName || job.company || '')

  return (
    <div onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{ background:'#111128', border:`1px solid ${h?co+'55':'rgba(255,255,255,.07)'}`, borderRadius:22, padding:compact?18:24, display:'flex', flexDirection:'column', gap:compact?12:16, transition:'all .3s cubic-bezier(.16,1,.3,1)', transform:h?'translateY(-6px)':'none', boxShadow:h?`0 24px 60px rgba(0,0,0,.5),0 0 0 1px ${co}33`:'none', position:'relative', overflow:'hidden', fontFamily:"'Outfit',sans-serif", animation:'ph-fadeup .65s cubic-bezier(.16,1,.3,1) both' }}>

      {/* Hover glow */}
      <div style={{ position:'absolute', top:-30, right:-30, width:120, height:120, background:`radial-gradient(circle,${co}18,transparent)`, borderRadius:'50%', pointerEvents:'none', opacity:h?1:0, transition:'opacity .3s' }}/>

      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:10 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <div style={{ width:compact?42:50, height:compact?42:50, borderRadius:compact?12:15, background:co, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:900, fontSize:compact?18:22, flexShrink:0, boxShadow:`0 8px 22px ${co}60`, position:'relative', overflow:'hidden' }}>
            {(job.recruiter?.companyName||job.company||'C')[0].toUpperCase()}
            <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(255,255,255,.18),transparent)' }}/>
          </div>
          <div>
            <div style={{ fontWeight:700, fontSize:compact?14:15, color:'#e2e8f8', lineHeight:1.3 }}>{job.title}</div>
            <div style={{ fontSize:12, color:'#475569', marginTop:3 }}>{job.recruiter?.companyName||job.company}</div>
          </div>
        </div>
        <Badge label={job.type||'Full-Time'}/>
      </div>

      {/* Description */}
      {!compact && <p style={{ fontSize:13, color:'#475569', lineHeight:1.75, margin:0, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{job.description||'Exciting opportunity to work with a dynamic team.'}</p>}

      {/* Skills */}
      {job.skills?.length>0 && (
        <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
          {job.skills.slice(0,compact?3:4).map(s=>(
            <span key={s} style={{ padding:'3px 10px', background:'rgba(6,182,212,.1)', border:'1px solid rgba(6,182,212,.22)', borderRadius:6, fontSize:11, color:'#67e8f9', fontWeight:600 }}>{s}</span>
          ))}
          {job.skills.length>(compact?3:4) && <span style={{ padding:'3px 10px', background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.08)', borderRadius:6, fontSize:11, color:'#475569', fontWeight:600 }}>+{job.skills.length-(compact?3:4)} more</span>}
        </div>
      )}

      {/* Meta */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
        {[['📍',job.location],['💰',job.package],['📅',fdt(job.lastDate)],['🏷',job.domain]].filter(([,v])=>v).map(([ic,v])=>(
          <div key={ic} style={{ display:'flex', alignItems:'center', gap:6, fontSize:12, color:'#475569' }}>
            <span>{ic}</span><span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{v}</span>
          </div>
        ))}
      </div>

      {/* Apply btn */}
      {showActions && (
        <button onClick={()=>!applied&&onApply?.(job._id)} disabled={applied} style={{ width:'100%', padding:'12px', borderRadius:13, fontWeight:800, fontSize:14, border:applied?'1px solid rgba(16,185,129,.3)':'none', cursor:applied?'not-allowed':'pointer', background:applied?'rgba(16,185,129,.1)':'linear-gradient(135deg,#06b6d4,#7c3aed)', color:applied?'#6ee7b7':'#fff', boxShadow:applied?'none':'0 8px 26px rgba(6,182,212,.4)', fontFamily:"'Outfit',sans-serif", transition:'all .3s', letterSpacing:'.03em' }}
          onMouseEnter={e=>{ if(!applied){ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 14px 36px rgba(6,182,212,.6)' }}}
          onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow=applied?'none':'0 8px 26px rgba(6,182,212,.4)' }}>
          {applied?'✓  Applied Successfully':'Apply Now →'}
        </button>
      )}
      <style>{`@keyframes ph-fadeup{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  )
}
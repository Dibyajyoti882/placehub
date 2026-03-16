import Badge from '../shared/Badge'

const COLORS = ['#06b6d4','#7c3aed','#ec4899','#10b981','#f59e0b','#4f46e5','#ef4444','#14b8a6']
const gc  = n => COLORS[(n?.charCodeAt(0)||65) % COLORS.length]
const fdt = d => d ? new Date(d).toLocaleDateString('en-IN',{ day:'2-digit', month:'short', year:'numeric' }) : 'N/A'

const STEPS   = ['Applied','Shortlisted','Selected']
const STEP_I  = { Applied:0, Shortlisted:1, Selected:2, Rejected:-1 }
const PROGRESS = { 0:'0%', 1:'43%', 2:'87%' }

export default function ApplicationCard({ app }) {
  const co       = gc(app.job?.recruiter?.companyName||app.job?.company||'')
  const stepIdx  = STEP_I[app.status] ?? 0
  const rejected = app.status === 'Rejected'

  return (
    <div style={{ background:'#111128', border:`1px solid ${rejected?'rgba(239,68,68,.22)':'rgba(255,255,255,.07)'}`, borderRadius:20, padding:22, fontFamily:"'Outfit',sans-serif", transition:'all .28s', animation:'ph-fadeup .6s cubic-bezier(.16,1,.3,1) both', position:'relative', overflow:'hidden' }}
      onMouseEnter={e=>{ e.currentTarget.style.borderColor=rejected?'rgba(239,68,68,.4)':co+'44'; e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 14px 40px rgba(0,0,0,.4)' }}
      onMouseLeave={e=>{ e.currentTarget.style.borderColor=rejected?'rgba(239,68,68,.22)':'rgba(255,255,255,.07)'; e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none' }}>

      {/* Left accent bar */}
      <div style={{ position:'absolute', left:0, top:16, bottom:16, width:3, borderRadius:'0 3px 3px 0', background:rejected?'#ef4444':`linear-gradient(to bottom,${co},${co}66)` }}/>

      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:14, flexWrap:'wrap', paddingLeft:10 }}>
        {/* Company + info */}
        <div style={{ display:'flex', alignItems:'center', gap:14, flex:1, minWidth:0 }}>
          <div style={{ width:52, height:52, borderRadius:15, background:co, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:900, fontSize:22, flexShrink:0, boxShadow:`0 8px 22px ${co}60`, position:'relative', overflow:'hidden' }}>
            {(app.job?.recruiter?.companyName||app.job?.company||'C')[0].toUpperCase()}
            <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(255,255,255,.18),transparent)' }}/>
          </div>
          <div style={{ minWidth:0 }}>
            <div style={{ fontWeight:700, fontSize:16, color:'#e2e8f8', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{app.job?.title||'Unknown Role'}</div>
            <div style={{ fontSize:13, color:'#475569', marginTop:3 }}>{app.job?.recruiter?.companyName||app.job?.company} · {app.job?.location}</div>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginTop:6, flexWrap:'wrap' }}>
              <span style={{ fontSize:11, color:'#1e293b' }}>Applied {fdt(app.createdAt)}</span>
              {app.job?.package && <span style={{ fontSize:12, fontWeight:700, color:'#6ee7b7' }}>{app.job.package}</span>}
              {app.job?.type    && <Badge label={app.job.type}/>}
            </div>
          </div>
        </div>
        <Badge label={app.status} dot/>
      </div>

      {/* Progress bar */}
      {!rejected && (
        <div style={{ marginTop:20, paddingLeft:10 }}>
          <div style={{ display:'flex', alignItems:'center', position:'relative' }}>
            {/* Track */}
            <div style={{ position:'absolute', left:'6%', right:'6%', top:'50%', transform:'translateY(-50%)', height:2, background:'rgba(255,255,255,.06)', zIndex:0 }}/>
            {/* Fill */}
            <div style={{ position:'absolute', left:'6%', top:'50%', transform:'translateY(-50%)', height:2, background:`linear-gradient(90deg,#06b6d4,${co})`, zIndex:0, transition:'width .8s ease', width:PROGRESS[stepIdx]||'0%' }}/>
            {STEPS.map((step,i)=>{
              const done    = i <= stepIdx
              const current = i === stepIdx
              return (
                <div key={step} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:6, position:'relative', zIndex:1 }}>
                  <div style={{ width:22, height:22, borderRadius:'50%', background:done?`linear-gradient(135deg,${co},${co}88)`:'rgba(255,255,255,.06)', border:`2px solid ${done?co:'rgba(255,255,255,.1)'}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:9, color:done?'#fff':'#334155', boxShadow:current?`0 0 14px ${co}88`:'none', transition:'all .4s' }}>
                    {done&&(i<stepIdx?'✓':'●')}
                  </div>
                  <span style={{ fontSize:10, fontWeight:700, color:done?'#94a3b8':'#334155', letterSpacing:'.04em', whiteSpace:'nowrap' }}>{step}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Rejected note */}
      {rejected && (
        <div style={{ marginTop:14, padding:'10px 14px', background:'rgba(239,68,68,.06)', border:'1px solid rgba(239,68,68,.18)', borderRadius:10, fontSize:12, color:'#f87171', paddingLeft:20 }}>
          Application not selected — keep going, the right role is out there 🌟
        </div>
      )}
      <style>{`@keyframes ph-fadeup{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  )
}
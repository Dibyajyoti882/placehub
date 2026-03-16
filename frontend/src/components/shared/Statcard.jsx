export default function StatCard({ icon, label, value, color='#06b6d4', sub, delay=0, onClick }) {
  return (
    <div onClick={onClick} style={{ padding:24, background:`linear-gradient(145deg,${color}14,${color}05)`, border:`1px solid ${color}28`, borderRadius:22, position:'relative', overflow:'hidden', animation:`ph-fadeup .65s cubic-bezier(.16,1,.3,1) ${delay}s both`, cursor:onClick?'pointer':'default', transformStyle:'preserve-3d', transition:'transform .45s cubic-bezier(.16,1,.3,1),box-shadow .45s ease,border-color .3s', fontFamily:"'Outfit',sans-serif" }}
      onMouseEnter={e=>{ e.currentTarget.style.transform='perspective(900px) rotateX(-5deg) rotateY(5deg) translateZ(12px) translateY(-6px)'; e.currentTarget.style.boxShadow=`20px 28px 70px rgba(0,0,0,.6),0 0 0 1px ${color}44`; e.currentTarget.style.borderColor=`${color}44` }}
      onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none'; e.currentTarget.style.borderColor=`${color}28` }}>
      <div style={{ position:'absolute', top:-28, right:-28, width:110, height:110, background:`radial-gradient(circle,${color}22,transparent)`, borderRadius:'50%', pointerEvents:'none' }}/>
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:2, background:`linear-gradient(90deg,transparent,${color}55,transparent)` }}/>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:18 }}>
        <div style={{ width:50, height:50, borderRadius:15, background:`linear-gradient(135deg,${color},${color}bb)`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, boxShadow:`0 8px 24px ${color}55,inset 0 1px 0 rgba(255,255,255,.22)` }}>{icon}</div>
        {sub && <span style={{ fontSize:10, fontWeight:800, color:'#6ee7b7', background:'rgba(16,185,129,.12)', border:'1px solid rgba(16,185,129,.28)', padding:'3px 9px', borderRadius:999, letterSpacing:'.05em' }}>{sub}</span>}
      </div>
      <div style={{ fontFamily:"'Playfair Display',serif", fontSize:42, color:'#e2e8f8', lineHeight:1, letterSpacing:'-.02em', marginBottom:6 }}>{value}</div>
      <div style={{ fontSize:11, color:'#475569', fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase' }}>{label}</div>
      <style>{`@keyframes ph-fadeup{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  )
}
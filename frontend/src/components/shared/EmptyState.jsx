export default function EmptyState({ icon='📭', title='Nothing here yet', sub='', action, actionLabel='Go Back' }) {
  return (
    <div style={{ textAlign:'center', padding:'70px 24px', fontFamily:"'Outfit',sans-serif" }}>
      <div style={{ position:'relative', display:'inline-flex', alignItems:'center', justifyContent:'center', marginBottom:22 }}>
        <div style={{ width:96, height:96, borderRadius:'50%', background:'rgba(6,182,212,.06)', border:'1px solid rgba(6,182,212,.14)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:42 }}>{icon}</div>
        <div style={{ position:'absolute', inset:-10, borderRadius:'50%', border:'1px dashed rgba(6,182,212,.14)', animation:'ph-spin 14s linear infinite' }}/>
      </div>
      <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, color:'#334155', margin:'0 0 8px', letterSpacing:'-.01em' }}>{title}</h3>
      {sub && <p style={{ fontSize:14, color:'#1e293b', marginBottom:22, lineHeight:1.7 }}>{sub}</p>}
      {action && (
        <button onClick={action} style={{ padding:'12px 28px', background:'linear-gradient(135deg,#06b6d4,#7c3aed)', border:'none', borderRadius:13, color:'#fff', fontWeight:700, fontSize:14, cursor:'pointer', fontFamily:"'Outfit',sans-serif", boxShadow:'0 8px 28px rgba(6,182,212,.38)', transition:'all .3s' }}
          onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 14px 36px rgba(6,182,212,.55)' }}
          onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 8px 28px rgba(6,182,212,.38)' }}>
          {actionLabel}
        </button>
      )}
      <style>{`@keyframes ph-spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )
}
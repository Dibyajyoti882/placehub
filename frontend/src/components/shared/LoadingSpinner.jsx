export default function LoadingSpinner({ fullPage = true }) {
  return (
    <div style={{ minHeight:fullPage?'55vh':'120px', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:16, fontFamily:"'Outfit',sans-serif" }}>
      <div style={{ position:'relative', width:52, height:52 }}>
        <div style={{ position:'absolute', inset:0, border:'2px solid rgba(6,182,212,.1)', borderRadius:'50%' }}/>
        <div style={{ position:'absolute', inset:0, border:'2px solid transparent', borderTopColor:'#06b6d4', borderRadius:'50%', animation:'ph-spin 1s linear infinite' }}/>
        <div style={{ position:'absolute', inset:8, border:'2px solid transparent', borderTopColor:'#7c3aed', borderRadius:'50%', animation:'ph-spin .7s linear infinite reverse' }}/>
        <div style={{ position:'absolute', top:'50%', left:'50%', width:7, height:7, background:'#06b6d4', borderRadius:'50%', transform:'translate(-50%,-50%)', boxShadow:'0 0 14px rgba(6,182,212,.9)' }}/>
      </div>
      <p style={{ color:'#1e3a5f', fontSize:10, fontWeight:700, letterSpacing:'.16em', textTransform:'uppercase', margin:0 }}>Loading…</p>
      <style>{`@keyframes ph-spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )
}
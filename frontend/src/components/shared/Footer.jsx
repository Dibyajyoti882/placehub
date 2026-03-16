export default function Footer() {
  return (
    <footer style={{ borderTop:'1px solid rgba(255,255,255,.05)', marginTop:'auto', fontFamily:"'Outfit',sans-serif" }}>
      <div style={{ maxWidth:1380, margin:'0 auto', padding:'24px 28px', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:14 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:28, height:28, borderRadius:8, background:'linear-gradient(135deg,#06b6d4,#7c3aed)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <span style={{ fontFamily:"'Playfair Display',serif", fontSize:13, color:'#fff', fontWeight:900 }}>P</span>
          </div>
          <span style={{ fontFamily:"'Playfair Display',serif", fontSize:14, color:'#1e293b' }}>PlaceHub</span>
        </div>
        <p style={{ fontSize:12, color:'#0f172a', fontWeight:500, margin:0 }}>© 2025 PlaceHub · Career Gateway · Built with ✦</p>
        <div style={{ display:'flex', gap:20 }}>
          {['Privacy','Terms','Support'].map(l=>(
            <a key={l} href="#" style={{ fontSize:12, color:'#1e293b', textDecoration:'none', fontWeight:600, letterSpacing:'.04em', transition:'color .2s' }}
              onMouseEnter={e=>e.currentTarget.style.color='#06b6d4'}
              onMouseLeave={e=>e.currentTarget.style.color='#1e293b'}>
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
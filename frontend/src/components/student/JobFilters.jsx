const DOMAINS   = ['Software','Data Science','AI/ML','Design','DevOps','Finance','Marketing','Operations','Other']
const LOCATIONS = ['Bangalore','Hyderabad','Mumbai','Chennai','Pune','Delhi NCR','Remote','Other']
const TYPES     = ['Full-Time','Internship']
const SORTS     = ['Latest','Highest Package','Deadline Soon']

const selSt = { background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.09)', borderRadius:12, color:'#e2e8f8', fontSize:13, padding:'10px 32px 10px 14px', outline:'none', cursor:'pointer', fontFamily:"'Outfit',sans-serif", transition:'border-color .22s', appearance:'none', WebkitAppearance:'none' }

export default function JobFilters({ filters, onChange, total=0, filtered=0 }) {
  const upd = (k,v) => onChange({...filters,[k]:v})
  const hasAny = filters.search||filters.domain||filters.type||filters.location||filters.sort

  return (
    <div style={{ background:'#111128', border:'1px solid rgba(255,255,255,.07)', borderRadius:20, padding:20, fontFamily:"'Outfit',sans-serif" }}>

      {/* Search row */}
      <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:14, flexWrap:'wrap' }}>
        <div style={{ flex:1, minWidth:220, position:'relative' }}>
          <span style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', fontSize:15, color:'#334155', pointerEvents:'none' }}>🔍</span>
          <input value={filters.search} onChange={e=>upd('search',e.target.value)} placeholder="Search title, company, skill…"
            style={{ width:'100%', background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.09)', borderRadius:12, color:'#e2e8f8', fontSize:13, padding:'10px 40px 10px 44px', outline:'none', fontFamily:"'Outfit',sans-serif", transition:'border-color .22s', boxSizing:'border-box' }}
            onFocus={e=>e.target.style.borderColor='rgba(6,182,212,.6)'}
            onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.09)'}/>
          {filters.search && <button onClick={()=>upd('search','')} style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'#475569', cursor:'pointer', fontSize:14, padding:2 }}>✕</button>}
        </div>
        <div style={{ fontSize:12, color:'#334155', fontWeight:700, whiteSpace:'nowrap' }}>
          <span style={{ color:'#67e8f9' }}>{filtered}</span> / {total} jobs
        </div>
      </div>

      {/* Filter row */}
      <div style={{ display:'flex', gap:10, flexWrap:'wrap', alignItems:'center' }}>
        {[['domain','All Domains',DOMAINS],['type','All Types',TYPES],['location','All Locations',LOCATIONS],['sort','Sort By',SORTS]].map(([k,ph,opts])=>(
          <div key={k} style={{ position:'relative' }}>
            <select value={filters[k]} onChange={e=>upd(k,e.target.value)} style={selSt}
              onFocus={e=>e.target.style.borderColor='rgba(6,182,212,.6)'}
              onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.09)'}>
              <option value="">{ph}</option>
              {opts.map(o=><option key={o}>{o}</option>)}
            </select>
            <span style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', color:'#334155', pointerEvents:'none', fontSize:10 }}>▾</span>
          </div>
        ))}

        {/* Active pills */}
        {['domain','type','location'].filter(k=>filters[k]).map(k=>(
          <div key={k} style={{ display:'flex', alignItems:'center', gap:6, padding:'6px 12px', background:'rgba(6,182,212,.1)', border:'1px solid rgba(6,182,212,.3)', borderRadius:999, fontSize:11, color:'#67e8f9', fontWeight:700 }}>
            {filters[k]}
            <button onClick={()=>upd(k,'')} style={{ background:'none', border:'none', color:'#67e8f9', cursor:'pointer', padding:0, fontSize:12, lineHeight:1 }}>✕</button>
          </div>
        ))}

        {/* Clear all */}
        {hasAny && (
          <button onClick={()=>onChange({search:'',domain:'',type:'',location:'',sort:''})} style={{ padding:'8px 16px', borderRadius:10, fontSize:12, fontWeight:700, background:'rgba(239,68,68,.1)', color:'#f87171', border:'1px solid rgba(239,68,68,.25)', cursor:'pointer', letterSpacing:'.04em', fontFamily:"'Outfit',sans-serif", transition:'all .2s', marginLeft:'auto' }}
            onMouseEnter={e=>e.currentTarget.style.background='rgba(239,68,68,.22)'}
            onMouseLeave={e=>e.currentTarget.style.background='rgba(239,68,68,.1)'}>
            ✕ Clear All
          </button>
        )}
      </div>
    </div>
  )
}
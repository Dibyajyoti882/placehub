const V = {
  cyan:   { bg:'rgba(6,182,212,.15)',  color:'#67e8f9', border:'rgba(6,182,212,.3)'  },
  violet: { bg:'rgba(124,58,237,.15)', color:'#c4b5fd', border:'rgba(124,58,237,.3)' },
  green:  { bg:'rgba(16,185,129,.15)', color:'#6ee7b7', border:'rgba(16,185,129,.3)' },
  amber:  { bg:'rgba(245,158,11,.15)', color:'#fde68a', border:'rgba(245,158,11,.3)' },
  red:    { bg:'rgba(239,68,68,.15)',  color:'#fca5a5', border:'rgba(239,68,68,.3)'  },
  rose:   { bg:'rgba(236,72,153,.15)', color:'#f9a8d4', border:'rgba(236,72,153,.3)' },
  orange: { bg:'rgba(251,146,60,.15)', color:'#fdba74', border:'rgba(251,146,60,.3)' },
  teal:   { bg:'rgba(20,184,166,.15)', color:'#99f6e4', border:'rgba(20,184,166,.3)' },
}
const AUTO = {
  Applied:'cyan', Shortlisted:'amber', Selected:'green', Rejected:'red',
  Pending:'orange', Approved:'green', Flagged:'red',
  'Full-Time':'violet', Internship:'orange', Active:'green', Inactive:'red',
}

export default function Badge({ label, variant, dot=false }) {
  const key = variant || AUTO[label] || 'cyan'
  const s   = V[key] || V.cyan
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:5, padding:'3px 10px', borderRadius:999, fontSize:10, fontWeight:800, letterSpacing:'.06em', whiteSpace:'nowrap', background:s.bg, color:s.color, border:`1px solid ${s.border}`, fontFamily:"'Outfit',sans-serif" }}>
      {dot && <span style={{ width:5, height:5, borderRadius:'50%', background:s.color, boxShadow:`0 0 5px ${s.color}`, display:'inline-block', flexShrink:0 }}/>}
      {label}
    </span>
  )
}
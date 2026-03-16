import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import useFetch from '../../hooks/useFetch'
import LoadingSpinner from '../../components/shared/LoadingSpinner'
import EmptyState from '../../components/shared/EmptyState'
import Badge from '../../components/shared/Badge'
import api from '../../utils/api'

const COLORS = ['#06b6d4','#7c3aed','#ec4899','#10b981','#f59e0b','#4f46e5','#ef4444','#14b8a6']
const gc = n => COLORS[(n?.charCodeAt(0)||65) % COLORS.length]

export default function ManageStudents() {
  const navigate = useNavigate()
  const { data, loading, setData } = useFetch('/admin/students')
  const [search, setSearch] = useState('')
  const [busy,   setBusy]   = useState({})

  const students = data?.students || data || []

  const shown = useMemo(() => {
    const q = search.toLowerCase()
    return !q ? students : students.filter(s => `${s.name} ${s.email} ${s.branch}`.toLowerCase().includes(q))
  }, [students, search])

  const doRemove = async id => {
    if (!window.confirm('Remove this student permanently?')) return
    setBusy(b=>({...b,[id]:true}))
    try { await api.delete('/admin/user/'+id); setData(prev => { const l=prev?.students||prev||[]; const u=l.filter(s=>s._id!==id); return prev?.students?{...prev,students:u}:u }) }
    catch(e){ console.error(e) }
    finally { setBusy(b=>({...b,[id]:false})) }
  }

  if (loading) return <LoadingSpinner/>

  return (
    <div style={{ maxWidth:1200, margin:'0 auto', padding:'36px 24px 60px', fontFamily:"'Outfit',sans-serif" }}>

      {/* Header */}
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', flexWrap:'wrap', gap:16, marginBottom:28 }}>
        <div>
          <button onClick={()=>navigate('/admin/dashboard')} style={{ display:'flex', alignItems:'center', gap:7, marginBottom:14, fontSize:13, color:'#475569', background:'none', border:'none', cursor:'pointer', fontFamily:"'Outfit',sans-serif", fontWeight:700, padding:0, transition:'color .2s' }}
            onMouseEnter={e=>e.currentTarget.style.color='#67e8f9'}
            onMouseLeave={e=>e.currentTarget.style.color='#475569'}>
            ← Dashboard
          </button>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, color:'#e2e8f8', margin:'0 0 6px', letterSpacing:'-.02em' }}>
            Manage <span style={{ background:'linear-gradient(135deg,#06b6d4,#7c3aed)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Students</span>
          </h1>
          <p style={{ color:'#334155', fontSize:14, margin:0 }}>{students.length} registered students</p>
        </div>

        {/* Search */}
        <div style={{ position:'relative', minWidth:280 }}>
          <span style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'#334155', fontSize:14 }}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name, email, branch…"
            style={{ width:'100%', background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.09)', borderRadius:13, color:'#e2e8f8', fontSize:13, padding:'11px 16px 11px 42px', outline:'none', fontFamily:"'Outfit',sans-serif", transition:'border-color .25s', boxSizing:'border-box' }}
            onFocus={e=>e.target.style.borderColor='rgba(6,182,212,.6)'}
            onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.09)'}/>
        </div>
      </div>

      {!shown.length
        ? <EmptyState icon="🎓" title={search?'No matching students':'No students yet'} sub={search?'Try a different search.':'No students have registered yet.'} action={search?()=>setSearch(''):undefined} actionLabel="Clear Search"/>
        : (
          <div style={{ background:'#111128', border:'1px solid rgba(255,255,255,.07)', borderRadius:22, overflow:'hidden' }}>
            {/* Table head */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 200px 100px 80px 120px', gap:12, padding:'14px 22px', background:'rgba(255,255,255,.02)', borderBottom:'1px solid rgba(255,255,255,.06)' }}>
              {['Student','Branch','CGPA','Status','Actions'].map(h=>(
                <div key={h} style={{ fontSize:10, fontWeight:700, color:'#334155', textTransform:'uppercase', letterSpacing:'.12em' }}>{h}</div>
              ))}
            </div>

            {shown.map((s,i)=>{
              const co = gc(s.name||'')
              return (
                <div key={s._id} style={{ display:'grid', gridTemplateColumns:'1fr 200px 100px 80px 120px', gap:12, padding:'16px 22px', borderBottom:i<shown.length-1?'1px solid rgba(255,255,255,.04)':'none', alignItems:'center', transition:'background .2s', animation:`ph-fadeup .5s ${i*.03}s both` }}
                  onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,.02)'}
                  onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                  {/* Student */}
                  <div style={{ display:'flex', alignItems:'center', gap:12, minWidth:0 }}>
                    <div style={{ width:38, height:38, borderRadius:11, background:`linear-gradient(135deg,${co},${co}88)`, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:900, fontSize:16, flexShrink:0, boxShadow:`0 5px 14px ${co}50` }}>
                      {s.name?.[0]?.toUpperCase()}
                    </div>
                    <div style={{ minWidth:0 }}>
                      <div style={{ fontWeight:700, fontSize:14, color:'#e2e8f8', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{s.name}</div>
                      <div style={{ fontSize:11, color:'#334155', marginTop:2, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{s.email}</div>
                    </div>
                  </div>
                  {/* Branch */}
                  <div style={{ fontSize:12, color:'#475569', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{s.branch||'—'}</div>
                  {/* CGPA */}
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:16, color:'#6ee7b7' }}>{s.cgpa||'—'}</div>
                  {/* Status */}
                  <Badge label={s.isActive!==false?'Active':'Inactive'} variant={s.isActive!==false?'green':'red'}/>
                  {/* Actions */}
                  <button disabled={busy[s._id]} onClick={()=>doRemove(s._id)} style={{ padding:'7px 14px', borderRadius:9, fontSize:12, fontWeight:700, background:'rgba(239,68,68,.1)', color:'#f87171', border:'1px solid rgba(239,68,68,.25)', cursor:busy[s._id]?'not-allowed':'pointer', opacity:busy[s._id]?.65:1, fontFamily:"'Outfit',sans-serif", transition:'all .22s' }}
                    onMouseEnter={e=>{ if(!busy[s._id]) e.currentTarget.style.background='rgba(239,68,68,.22)' }}
                    onMouseLeave={e=>e.currentTarget.style.background='rgba(239,68,68,.1)'}>
                    {busy[s._id]?'…':'Remove'}
                  </button>
                </div>
              )
            })}
          </div>
        )
      }
      <style>{`@keyframes ph-fadeup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  )
}
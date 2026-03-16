import { useNavigate } from 'react-router-dom'
import useFetch from '../../hooks/useFetch'
import JobManagement from '../../components/admin/JobManagement'
import LoadingSpinner from '../../components/shared/LoadingSpinner'

export default function ManageJobs() {
  const navigate = useNavigate()
  const { data, loading, refetch } = useFetch('/admin/jobs')

  if (loading) return <LoadingSpinner/>

  const jobs = data?.jobs || data || []

  return (
    <div style={{ maxWidth:1200, margin:'0 auto', padding:'36px 24px 60px', fontFamily:"'Outfit',sans-serif" }}>
      <div style={{ marginBottom:28 }}>
        <button onClick={()=>navigate('/admin/dashboard')} style={{ display:'flex', alignItems:'center', gap:7, marginBottom:14, fontSize:13, color:'#475569', background:'none', border:'none', cursor:'pointer', fontFamily:"'Outfit',sans-serif", fontWeight:700, padding:0, transition:'color .2s' }}
          onMouseEnter={e=>e.currentTarget.style.color='#f9a8d4'}
          onMouseLeave={e=>e.currentTarget.style.color='#475569'}>
          ← Dashboard
        </button>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, color:'#e2e8f8', margin:'0 0 6px', letterSpacing:'-.02em' }}>
          Manage <span style={{ background:'linear-gradient(135deg,#ec4899,#7c3aed)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Jobs</span>
        </h1>
        <p style={{ color:'#334155', fontSize:14, margin:0 }}>{jobs.length} job listings · flag suspicious posts or remove them</p>
      </div>

      <div style={{ background:'#111128', border:'1px solid rgba(255,255,255,.07)', borderRadius:22, padding:28 }}>
        <JobManagement jobs={jobs} onUpdate={refetch}/>
      </div>
    </div>
  )
}
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import JobPostForm from '../../components/recruiter/JobPostForm'
import { useAuth } from '../../hooks/useAuth'

export default function PostJob() {
  const navigate        = useNavigate()
  const { user }        = useAuth()
  const [success, setSuccess] = useState(null)

  if (!user?.isApproved) {
    return (
      <div style={{ maxWidth:620, margin:'80px auto', padding:'0 24px', textAlign:'center', fontFamily:"'Outfit',sans-serif" }}>
        <div style={{ width:80, height:80, borderRadius:'50%', background:'rgba(245,158,11,.1)', border:'1px solid rgba(245,158,11,.25)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:36, margin:'0 auto 22px' }}>⏳</div>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:26, color:'#e2e8f8', margin:'0 0 12px' }}>Account Pending Approval</h2>
        <p style={{ color:'#475569', fontSize:14, lineHeight:1.75, margin:'0 0 28px' }}>An admin needs to approve your recruiter account before you can post jobs. This usually takes less than 24 hours.</p>
        <button onClick={()=>navigate('/recruiter/dashboard')} style={{ padding:'12px 28px', borderRadius:13, fontSize:14, fontWeight:700, background:'rgba(124,58,237,.1)', color:'#c4b5fd', border:'1px solid rgba(124,58,237,.28)', cursor:'pointer', fontFamily:"'Outfit',sans-serif" }}>← Back to Dashboard</button>
      </div>
    )
  }

  if (success) {
    return (
      <div style={{ maxWidth:560, margin:'80px auto', padding:'0 24px', textAlign:'center', fontFamily:"'Outfit',sans-serif" }}>
        <div style={{ position:'relative', marginBottom:28 }}>
          <div style={{ width:90, height:90, borderRadius:'50%', background:'linear-gradient(135deg,#10b981,#059669)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:40, margin:'0 auto', boxShadow:'0 16px 40px rgba(16,185,129,.5)', animation:'ph-pop .6s cubic-bezier(.16,1,.3,1) both' }}>🎉</div>
          <div style={{ position:'absolute', inset:-14, borderRadius:'50%', border:'1px dashed rgba(16,185,129,.3)', animation:'ph-spin 12s linear infinite', margin:'0 auto', width:118, height:118, left:'50%', top:'50%', transform:'translate(-50%,-50%)' }}/>
        </div>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:30, color:'#e2e8f8', margin:'0 0 10px' }}>Job Posted!</h2>
        <p style={{ color:'#475569', fontSize:14, lineHeight:1.75, margin:'0 0 10px' }}>
          <strong style={{ color:'#67e8f9' }}>{success.title}</strong> is now live and visible to students.
        </p>
        <p style={{ color:'#334155', fontSize:13, margin:'0 0 30px' }}>Applications will appear in your Applicants section.</p>
        <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
          <button onClick={()=>setSuccess(null)} style={{ padding:'12px 26px', borderRadius:13, fontSize:14, fontWeight:700, background:'rgba(255,255,255,.04)', color:'#64748b', border:'1px solid rgba(255,255,255,.08)', cursor:'pointer', fontFamily:"'Outfit',sans-serif", transition:'all .2s' }}>+ Post Another</button>
          <button onClick={()=>navigate('/recruiter/applicants')} style={{ padding:'12px 26px', borderRadius:13, fontSize:14, fontWeight:700, background:'linear-gradient(135deg,#7c3aed,#4f46e5)', color:'#fff', border:'none', cursor:'pointer', fontFamily:"'Outfit',sans-serif", boxShadow:'0 8px 26px rgba(124,58,237,.45)', transition:'all .3s' }}
            onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 14px 36px rgba(124,58,237,.65)' }}
            onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 8px 26px rgba(124,58,237,.45)' }}>
            View Applicants →
          </button>
        </div>
        <style>{`@keyframes ph-pop{from{opacity:0;transform:scale(.5)} to{opacity:1;transform:scale(1)}} @keyframes ph-spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    )
  }

  return (
    <div style={{ maxWidth:760, margin:'0 auto', padding:'36px 24px 60px', fontFamily:"'Outfit',sans-serif" }}>

      {/* Header */}
      <div style={{ marginBottom:28 }}>
        <button onClick={()=>navigate('/recruiter/dashboard')} style={{ display:'flex', alignItems:'center', gap:7, marginBottom:20, fontSize:13, color:'#475569', background:'none', border:'none', cursor:'pointer', fontFamily:"'Outfit',sans-serif', fontWeight:700, transition:'color .2s', padding:0" }}
          onMouseEnter={e=>e.currentTarget.style.color='#c4b5fd'}
          onMouseLeave={e=>e.currentTarget.style.color='#475569'}>
          ← Back to Dashboard
        </button>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, color:'#e2e8f8', margin:'0 0 6px', letterSpacing:'-.02em' }}>
          Post a <span style={{ background:'linear-gradient(135deg,#7c3aed,#4f46e5)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>New Job</span>
        </h1>
        <p style={{ color:'#334155', fontSize:14, margin:0 }}>Fill in the details below to publish your opening to students</p>
      </div>

      {/* Form card */}
      <div style={{ background:'#111128', border:'1px solid rgba(255,255,255,.08)', borderRadius:26, padding:40, position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:'linear-gradient(90deg,transparent,#7c3aed,transparent)', opacity:.85 }}/>
        <div style={{ position:'absolute', top:'-20%', right:'-5%', width:300, height:300, background:'radial-gradient(circle,rgba(124,58,237,.1),transparent 70%)', borderRadius:'50%', filter:'blur(50px)', pointerEvents:'none' }}/>
        <div style={{ position:'relative' }}>
          <JobPostForm onSuccess={setSuccess} onCancel={()=>navigate('/recruiter/dashboard')}/>
        </div>
      </div>
    </div>
  )
}
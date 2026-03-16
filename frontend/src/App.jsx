import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/shared/ProtectedRoute'
import Navbar from './components/shared/Navbar'
import Footer from './components/shared/Footer'

// Auth pages
import Login    from './pages/auth/Login'
import Register from './pages/auth/Register'

// Student pages
import StudentDashboard from './pages/student/StudentDashboard'
import Jobs             from './pages/student/Jobs'
import MyApplications   from './pages/student/MyApplications'
import Profile          from './pages/student/Profile'

// Recruiter pages
import RecruiterDashboard from './pages/recruiter/RecruiterDashboard'
import PostJob            from './pages/recruiter/PostJob'
import ViewApplicants     from './pages/recruiter/ViewApplicants'

// Admin pages
import AdminDashboard   from './pages/admin/AdminDashboard'
import ManageStudents   from './pages/admin/ManageStudents'
import ManageRecruiters from './pages/admin/ManageRecruiters'
import ManageJobs       from './pages/admin/ManageJobs'

/* ── Shell – wraps protected pages with Navbar + Footer ─────────────────── */
function Shell() {
  return (
    <div style={{ display:'flex', flexDirection:'column', minHeight:'100vh' }}>
      <Navbar />
      <main style={{ flex:1 }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

/* ── App ─────────────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          {/* ── Public routes ──────────────────────────────────────────── */}
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ── Student routes ─────────────────────────────────────────── */}
          <Route element={<ProtectedRoute roles={['student']}><Shell /></ProtectedRoute>}>
            <Route path="/student/dashboard"    element={<StudentDashboard />} />
            <Route path="/student/jobs"         element={<Jobs />} />
            <Route path="/student/applications" element={<MyApplications />} />
            <Route path="/student/profile"      element={<Profile />} />
          </Route>

          {/* ── Recruiter routes ───────────────────────────────────────── */}
          <Route element={<ProtectedRoute roles={['recruiter']}><Shell /></ProtectedRoute>}>
            <Route path="/recruiter/dashboard"  element={<RecruiterDashboard />} />
            <Route path="/recruiter/post-job"   element={<PostJob />} />
            <Route path="/recruiter/applicants" element={<ViewApplicants />} />
          </Route>

          {/* ── Admin routes ───────────────────────────────────────────── */}
          <Route element={<ProtectedRoute roles={['admin']}><Shell /></ProtectedRoute>}>
            <Route path="/admin/dashboard"  element={<AdminDashboard />} />
            <Route path="/admin/students"   element={<ManageStudents />} />
            <Route path="/admin/recruiters" element={<ManageRecruiters />} />
            <Route path="/admin/jobs"       element={<ManageJobs />} />
          </Route>

          {/* ── Fallback ───────────────────────────────────────────────── */}
          <Route path="/"   element={<Navigate to="/login" replace />} />
          <Route path="*"   element={<Navigate to="/login" replace />} />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
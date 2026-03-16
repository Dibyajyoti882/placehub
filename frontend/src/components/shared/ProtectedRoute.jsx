import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import LoadingSpinner from './LoadingSpinner'

export default function ProtectedRoute({ children, roles=[] }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingSpinner/>
  if (!user)   return <Navigate to="/login" replace/>
  if (roles.length>0 && !roles.includes(user.role)) {
    const dest = { student:'/student/dashboard', recruiter:'/recruiter/dashboard', admin:'/admin/dashboard' }
    return <Navigate to={dest[user.role]||'/login'} replace/>
  }
  return children
}
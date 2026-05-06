import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { PageLoader } from './Spinner'

export const ProtectedRoute = ({ children }) => {
  const { isAuth, loading } = useAuth()
  const loc = useLocation()
  if (loading)  return <PageLoader />
  if (!isAuth)  return <Navigate to="/login" state={{ from: loc }} replace />
  return children
}

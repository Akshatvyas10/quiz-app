import React from 'react'
import { Navigate } from 'react-router-dom'
interface ProtectedRouteProps {
  children: React.ReactNode

}
const ProtectedRouter: React.FC<ProtectedRouteProps> = ({ children }) => {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('role')

  if (!token || !role) {
    localStorage.clear()
    return <Navigate to="/" />;
  }

  return <>{children}</>;
}

export default ProtectedRouter
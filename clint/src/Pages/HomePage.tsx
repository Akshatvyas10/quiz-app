import React from 'react'
import AdminDashboard from '../components/Admin Routs/AdminDashboard';
import UserDashboard from '../components/User Rrouts/UserDashboard';

const HomePage: React.FC = () => {
  const UserRole = localStorage.getItem('role');
  return (
    <div>
      {UserRole == 'admin' && <AdminDashboard />}
      {UserRole == 'user' && <UserDashboard />}
    </div>
  )
}

export default HomePage

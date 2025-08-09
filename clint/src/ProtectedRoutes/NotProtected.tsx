import React from 'react'
import { Navigate } from 'react-router-dom';


interface NotProtectedRouteProps {
    children: React.ReactNode

}

export const NotProtected: React.FC<NotProtectedRouteProps> = ({ children }) => {

    const token = localStorage.getItem('token')
    const role = localStorage.getItem('role')

    if (role == 'admin' && token) {
        return <Navigate to='/admin/dashboard' />
    }
    if (role == 'user' && token) {
        return <Navigate to='/user/dashboard' />
    }
    else {

        return <>{children}</>;
    }
}

export default NotProtected
import React from 'react'
import { Outlet } from 'react-router-dom'
import Navigationbar from '../components/NavigationBar'

const AuthLayout:React.FC = () => {
  return (
    <div>
       <Navigationbar/>
        <Outlet/>
    </div>
  )
}

export default AuthLayout
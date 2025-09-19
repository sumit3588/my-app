import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layouts from './assets/components/layouts/Layouts'
import Home from './assets/components/layouts/Home'
import Login from './assets/components/layouts/Login'
import UserRegister from './assets/components/layouts/UserRegister'
import UserDashboard from './assets/components/users/UserDashboard'
import UserLayouts from './assets/components/users/UserLayouts'
import AdminLogin from './assets/components/admins/AdminLogin'
import AdminDashboard from './assets/components/admins/AdminDashboard'
import AdminLayouts from './assets/components/admins/AdminLayouts'
import UsersManagement from './assets/components/admins/UsersManagement'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' Component={Layouts}>
          <Route index Component={Home} />
          <Route path='/login' Component={Login} />
          <Route path='/user-register' Component={UserRegister} />
        </Route>
        <Route path='/users' Component={UserLayouts}>
          <Route index Component={UserDashboard} />
        </Route>
        <Route path='/admin-login' Component={AdminLogin}></Route>
        <Route path='/admins' Component={AdminLayouts}>
          <Route index Component={AdminDashboard} />
          <Route path='users-management' Component={UsersManagement} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

import React from 'react'
import { Routes,BrowserRouter,Route, Navigate } from "react-router-dom"
import Dashboard from './components/Dashboard'
import LoginForm from './components/LoginForm'
import KycManagement from './components/KycManagement'
import Chat from "./components/Chat"
import Ludo from "./components/Ludo"
import "./App.css"



export default function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>

        <Route path='/' element={<Navigate  to="/Dashboard" replace/>}/>
        <Route path="/Dashboard"  element={<Dashboard/>} />
        <Route path="/admin/support/chat/:ticketId" element={<Chat />} />
         <Route path="/login"  element={<LoginForm/>} />
        <Route path="/LoginForm"  element={<LoginForm />} />
        <Route path="/KycManagement"  element={<KycManagement/>} />
          <Route path="/ludo"  element={<Ludo/>} />

      

      </Routes>      

      </BrowserRouter>
     
      
    </div>
  )
}

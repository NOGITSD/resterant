import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
export default function App(){return(<div className='app'><Navbar/><main className='container'><Outlet/></main><footer className='footer'>© SmartFood Platform</footer></div>)}
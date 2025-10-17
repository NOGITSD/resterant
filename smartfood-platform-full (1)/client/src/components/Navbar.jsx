import React from 'react'
import { Link } from 'react-router-dom'
export default function Navbar(){return(<nav className='navbar'><div className='brand'><Link to='/'>SmartFood</Link></div><div className='menu'><Link to='/menu'>เมนู</Link><Link to='/checkout'>ชำระเงิน</Link><Link to='/orders'>คำสั่งซื้อของฉัน</Link><Link to='/admin'>หลังบ้าน</Link><Link to='/login'>เข้าสู่ระบบ</Link></div></nav>)}
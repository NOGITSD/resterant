import React from 'react'
import { Link } from 'react-router-dom'
export default function Home(){return(<section><h1>ยินดีต้อนรับสู่ SmartFood</h1><p>สั่งอาหารง่าย ๆ เลือกเมนู ปักหมุด และชำระด้วย PromptPay</p><Link className='btn' to='/menu'>เริ่มสั่งอาหาร</Link></section>)}
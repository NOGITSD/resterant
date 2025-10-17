import React,{useEffect,useState}from'react'
import{getMyOrders}from'../api/orderApi'
export default function OrderHistory(){const[orders,setOrders]=useState([]);useEffect(()=>{getMyOrders().then(setOrders).catch(console.error)},[]);return(<section><h2>คำสั่งซื้อของฉัน</h2><ul>{orders.map(o=><li key={o.orderId}>{o.orderId} - {o.status} - {o.total} บาท</li>)}</ul></section>)}
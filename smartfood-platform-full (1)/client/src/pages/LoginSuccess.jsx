import React,{useEffect}from'react'
import{useNavigate}from'react-router-dom'
export default function LoginSuccess(){const nav=useNavigate();useEffect(()=>{const token=new URLSearchParams(window.location.search).get('token');if(token){localStorage.setItem('token',token);nav('/')}},[nav]);return <p>กำลังเข้าสู่ระบบ...</p> }
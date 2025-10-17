import express from'express'
import cors from'cors'
import 'dotenv/config'
import authRoutes from'./routes/authRoutes.js'
import menuRoutes from'./routes/menuRoutes.js'
import orderRoutes from'./routes/orderRoutes.js'
import paymentRoutes from'./routes/paymentRoutes.js'
import lineRoutes from'./routes/lineRoutes.js'
import webhookRoutes from'./routes/webhookRoutes.js'
import { googleAuthInit } from './services/googleAuthService.js'

const app=express()
app.use(cors())
app.use(express.json())
googleAuthInit(app)

app.get('/',(req,res)=>res.json({ok:true,name:'SmartFood Platform API'}))
app.use('/auth',authRoutes)
app.use('/api/menu',menuRoutes)
app.use('/api/orders',orderRoutes)
app.use('/api/payments',paymentRoutes)
app.use('/api/line',lineRoutes)
app.use('/webhook',webhookRoutes)

const PORT=process.env.PORT||5000
app.listen(PORT,()=>console.log(`API running on http://localhost:${PORT}`))
import{Router}from'express'
import{createQR}from'../controllers/paymentController.js'
const r=Router()
r.post('/qr',createQR)
export default r
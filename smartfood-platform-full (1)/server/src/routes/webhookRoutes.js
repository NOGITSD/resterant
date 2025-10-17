import{Router}from'express'
import{paymentWebhook}from'../controllers/webhookController.js'
const r=Router()
r.post('/payment',paymentWebhook)
export default r
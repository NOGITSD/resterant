import{Router}from'express'
import{createOrder,listOrders,listMyOrders}from'../controllers/orderController.js'
import{requireAuth}from'../middleware/authMiddleware.js'
const r=Router()
r.post('/',createOrder)
r.get('/',requireAuth,listOrders)
r.get('/my',requireAuth,listMyOrders)
export default r
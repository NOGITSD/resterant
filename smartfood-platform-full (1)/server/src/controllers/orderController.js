import Order from'../models/Order.js'
export async function createOrder(req,res){const userId=req.userId||null;const order=await Order.create({userId,...req.body});res.json(order)}
export async function listOrders(req,res){res.json(await Order.list())}
export async function listMyOrders(req,res){res.json(await Order.listByUser(req.userId))}
import Payment from'../models/Payment.js'
import Order from'../models/Order.js'
import{generatePromptPayQRDataURL}from'../services/promptpayService.js'
import{config}from'../config/env.js'
export async function createQR(req,res){const{orderId,amount}=req.body;if(!orderId||!amount)return res.status(400).json({error:'orderId & amount required'});const order=await Order.get(orderId);if(!order)return res.status(404).json({error:'Order not found'});const{dataUrl,payload}=await generatePromptPayQRDataURL({promptpayId:config.promptpay.merchantId,amount:Number(amount)});await Payment.create({orderId,method:'promptpay',amount,status:'pending',meta:{payload}});res.json({orderId,qrDataUrl:dataUrl,payload})}
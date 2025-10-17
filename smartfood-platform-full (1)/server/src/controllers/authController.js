import User from'../models/User.js'
export async function me(req,res){const user=await User.findById(req.userId);res.json({user})}
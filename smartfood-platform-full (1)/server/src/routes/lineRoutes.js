import{Router}from'express'
import{linkAccount,addPoints}from'../controllers/lineController.js'
const r=Router()
r.post('/link',linkAccount)
r.post('/points',addPoints)
export default r
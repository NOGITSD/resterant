import{Router}from'express'
import{requireAuth}from'../middleware/authMiddleware.js'
import{googleAuth,googleCallback}from'../services/googleAuthService.js'
import{me}from'../controllers/authController.js'
const r=Router()
r.get('/google',googleAuth)
r.get('/google/callback',googleCallback)
r.get('/me',requireAuth,me)
export default r
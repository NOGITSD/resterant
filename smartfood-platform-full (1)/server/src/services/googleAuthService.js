import passport from'passport'
import{Strategy as GoogleStrategy}from'passport-google-oauth20'
import{config}from'../config/env.js'
import User from'../models/User.js'
import{signToken}from'../utils/jwt.js'

passport.use(new GoogleStrategy({clientID:config.google.clientID,clientSecret:config.google.clientSecret,callbackURL:config.google.callbackURL},async(accessToken,refreshToken,profile,done)=>{try{let user=await User.findOne({googleId:profile.id});if(!user){user=await User.create({googleId:profile.id,email:profile.emails?.[0]?.value,name:profile.displayName,avatar:profile.photos?.[0]?.value})}return done(null,user)}catch(e){return done(e)}}))

export function googleAuthInit(app){app.use(passport.initialize())}
export const googleAuth=passport.authenticate('google',{scope:['profile','email']})
export function googleCallback(req,res,next){passport.authenticate('google',{session:false},(err,user)=>{if(err||!user)return res.redirect((process.env.CLIENT_BASE||'http://localhost:5173')+'/login?error=oauth');const token=signToken({id:user.id});const redirect=(process.env.CLIENT_BASE||'http://localhost:5173')+'/login-success?token='+token;return res.redirect(redirect)})(req,res,next)}
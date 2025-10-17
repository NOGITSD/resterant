import axios from'axios'
import{config}from'../config/env.js'
export async function pushText(to,text,attempt=1){try{await axios.post('https://api.line.me/v2/bot/message/push',{to,messages:[{type:'text',text}]},{headers:{Authorization:`Bearer ${config.line.channelAccessToken}`}});return true}catch(e){if(attempt<3){await new Promise(r=>setTimeout(r,400*attempt));return pushText(to,text,attempt+1)}throw e}}
export function calcPoints(amount){return Math.floor((Number(amount)||0)/100)}
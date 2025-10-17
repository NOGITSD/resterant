const logs=[]
export default{async add(e){logs.push({...e,createdAt:new Date().toISOString()});return true},async list(){return logs}}
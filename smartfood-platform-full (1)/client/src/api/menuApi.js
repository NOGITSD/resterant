const API=import.meta.env.VITE_API_URL||'http://localhost:5000'
export async function fetchMenus(){const r=await fetch(`${API}/api/menu`);return r.json()}
const API=import.meta.env.VITE_API_URL||'http://localhost:5000'
export async function createOrder(p){const r=await fetch(`${API}/api/orders`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)});return r.json()}
export async function createQR(p){const r=await fetch(`${API}/api/payments/qr`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)});return r.json()}
export async function getMyOrders(){const t=localStorage.getItem('token');const r=await fetch(`${API}/api/orders/my`,{headers:{Authorization:`Bearer ${t}`}});return r.json()}
export async function adminGetOrders(){const t=localStorage.getItem('token');const r=await fetch(`${API}/api/orders`,{headers:{Authorization:`Bearer ${t}`}});return r.json()}
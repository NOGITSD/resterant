# SmartFood Platform (Full)
ระบบสั่งอาหาร + PromptPay Dynamic QR (EMVCo) + Google OAuth2 + LINE OA Points

## Start
### Backend
```
cd server
npm install
npm run dev
```
API: http://localhost:5000

### Frontend
```
cd client
npm install
npm run dev
```
Front: http://localhost:5173

ตั้งค่า ENV:
- server/.env → GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, LINE_TOKEN, PROMPTPAY_ID
- client/.env → VITE_API_URL=http://localhost:5000

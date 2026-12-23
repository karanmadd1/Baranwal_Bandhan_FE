# Baranwal Bandhan — React Frontend

A React + Vite starter frontend for the existing Baranwal Bandhan Spring Boot backend.

## Requirements
- Node.js 20.19+ or 22.12+ recommended (Node 24 is supported)
- npm
- Spring Boot backend running at `http://localhost:8080`

## Install and run (Windows CMD)
```bat
cd frontend\baranwal-bandhan-web
copy .env.example .env
npm install
npm run dev
```
Open http://localhost:5173

## Build
```bat
npm run build
npm run preview
```

## Backend configuration
Edit `.env`:
```env
VITE_API_BASE_URL=http://localhost:8080
```
Restart the Vite server after changing `.env`.

## Included screens
- Public landing page
- Registration and login (JWT)
- Protected member dashboard
- Profile creation/update, profile search by city, profile details
- Contact lookup (backend decides whether to return member or admin contact)
- Monthly/yearly subscription starter screen
- Notifications and mark-as-read
- Admin user management and contact-view logs

## API assumptions based on the supplied backend documentation
- Auth: `/api/auth/register`, `/api/auth/login`, `/api/auth/me`
- Profiles: `/api/profiles`, `/api/profiles/me`, `/api/profiles/search`, `/api/profiles/{id}`, `/api/profiles/{id}/contact`
- Subscription: `/api/subscription/buy`, `/api/subscription/me`
- Notifications: `/api/notifications`, `/api/notifications/{id}/read`
- Admin: `/api/admin/users`, `/api/admin/logs`, `/api/admin/users/{id}/activate`, `/deactivate`, `/premium`

## Important integration notes
1. Admin route currently checks `user.email === "admin@gmail.com"` because the backend documentation describes this email-based admin check. Keep frontend and backend authorization aligned; backend authorization is the security boundary.
2. Subscription plan prices are display placeholders. Confirm actual backend plan pricing before production use.
3. The documented backend includes Razorpay order creation and verification. This starter intentionally does not fake a successful payment. Integrate the Razorpay Checkout flow using the real backend order/verification responses.
4. The backend must have CORS configured for `http://localhost:5173`.
5. API response shapes may differ slightly from the documentation; adjust mapping in the relevant page after testing with Swagger.

## Folder guide
- `src/services/api.js`: Axios instance and JWT header
- `src/context/AuthContext.jsx`: login, registration, logout, current user
- `src/components`: layouts and route guard
- `src/pages`: application screens

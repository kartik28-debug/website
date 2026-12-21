# NK Spices — Official Brand & E-Commerce Platform

Where Quality Matters.

## Tech Stack
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, GSAP, Three.js, `pdfjs-dist`
- **Backend**: Node.js (Express 5) + built-in `node:sqlite` (`DatabaseSync`)
- **Security**: `scrypt` password hashing, HMAC-signed `HttpOnly` admin session cookies, `helmet`

## Setup & Environment
1. Copy `.env.example` to `.env` and configure `SESSION_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run development servers (API + Vite):
   ```bash
   npm run dev
   ```
4. Build and run production server:
   ```bash
   npm run build
   npm start
   ```

# PixelAI — Implementation Plan

**Version:** 2.0 (MVP)  
**Date:** December 5, 2026  
**Primary References:**
- Functional & Architectural Requirements: [prd.md](file:///d:/desktop/pixelAi/prd.md)
- Visual & UI/UX Design System: [pixelai_design_system.md](file:///d:/desktop/pixelAi/design-preference/stitch_pixelai_image_studio/pixelai_design_system.md)
- HTML Screen References: `design-preference/stitch_pixelai_image_studio/*/code.html`

---

## Design & PRD Alignment Notes

1. **Google Sign-In Modal (`pixelai_google_sign_in_modal/code.html`):** Triggered directly from the Landing Page CTAs ("Continue with Google" / "Start Editing Free") without a separate `/login` route, matching `prd.md`.
2. **Unified Editor with 5 Tool Views:** The 5 editor HTML references (`editor_background_remover`, `editor_image_resizer`, `editor_image_compressor`, `editor_image_filters`, `editor_format_converter`) and `editor_processing_error_states` map to a single reusable `/editor` page with tool-switching tabs/sidebar and unified loading, empty, and error/insufficient-credit states.
3. **Typography & Palette:** Use **Plus Jakarta Sans** (headings), **Inter** (UI/body), and **JetBrains Mono** (dimensions, percentages, credit balances, timestamps) with light-mode surfaces (`#FFFFFF`, `#F8FAFC`, `#F1F5F9`) and deep violet (`#5B21B6` / `#6D28D9`) primary accents.
4. **Third-Party API Verification:** ClearBackdrop API endpoints, headers, and response formats are **not** assumed; they will be verified against official ClearBackdrop documentation during Phase 3.

---

## Phase 1: Complete Frontend Development

### Objectives
Initialize the React.js (Vite) + Tailwind CSS frontend inside `client/`, build all pages, reusable components, and all five image editing tool interfaces matching the Google Stitch design references using mock data, and verify the entire frontend before starting backend development.

### Detailed Implementation Tasks
1. Create root `.gitignore` and initialize `client/` with Vite (`react` template) and Tailwind CSS.
2. Configure `client/tailwind.config.js` and `client/index.html` with Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`) and Stitch design tokens.
3. Create `client/.env.example` (`VITE_API_BASE_URL`, `VITE_RAZORPAY_KEY_ID`).
4. Build shared components:
   - `Navbar.jsx` (unauthenticated vs. authenticated states, credit balance badge, profile menu)
   - `Footer.jsx`
   - `GoogleSignInModal.jsx` (from `pixelai_google_sign_in_modal/code.html`)
   - `BeforeAfterSlider.jsx` (interactive image comparison)
   - `ProtectedRoute.jsx` (mocked auth guard for Phase 1)
5. Build `Landing.jsx` matching `pixelai_landing_page/code.html` (Navbar, Hero, Editing Tools showcase, Before & After demo, How It Works, Pricing preview, FAQ accordion, Footer).
6. Build `Dashboard.jsx` matching `pixelai_user_dashboard/code.html` (Available Credits card, Processed Image statistics, Quick-launch tool cards, Recent Image History grid with mock download/delete, User Profile summary).
7. Build `Editor.jsx` matching all 5 editor tool references + `editor_processing_error_states/code.html` (tool switcher, drag-and-drop upload, dynamic controls for `bg-remove`, `resize`, `compress`, `filter`, `convert`, credit cost indicator, loading/empty/error states, before-and-after preview, download button).
8. Build `Pricing.jsx` matching `pixelai_pricing_buy_credits/code.html` (Starter ₹99/50, Pro ₹199/150, Premium ₹499/500 cards, mock checkout trigger, recent payment history table).
9. Configure `react-router-dom` routes (`/`, `/dashboard`, `/editor`, `/editor/:tool`, `/pricing`) and `AuthContext.jsx` with mock data (`mockData.js`).

### Required Dependencies
- `react`, `react-dom`, `react-router-dom`, `lucide-react`, `tailwindcss`, `postcss`, `autoprefixer`

### Files & Folders to Create
- `.gitignore`
- `client/index.html`, `client/package.json`, `client/vite.config.js`, `client/tailwind.config.js`, `client/.env.example`
- `client/src/App.jsx`, `client/src/main.jsx`, `client/src/index.css`
- `client/src/context/AuthContext.jsx`
- `client/src/utils/mockData.js`
- `client/src/components/` (`Navbar.jsx`, `Footer.jsx`, `GoogleSignInModal.jsx`, `BeforeAfterSlider.jsx`, `ProtectedRoute.jsx`)
- `client/src/pages/` (`Landing.jsx`, `Dashboard.jsx`, `Editor.jsx`, `Pricing.jsx`)

### Functional Requirements
- Complete navigation across all 4 pages and 5 editor tools.
- Interactive mock authentication, mock credit balance, mock image processing, and mock payment history.
- Responsive layouts across desktop, tablet, and mobile, including loading, empty, and error states.

### Testing & Verification Steps
- Run `npm run dev` in `client/` and verify zero console/build errors.
- Visually compare all pages against `design-preference/stitch_pixelai_image_studio/*/code.html` at desktop (1440px), tablet (768px), and mobile (375px).
- Test all interactive states (Google Sign-In modal, tool switching, drag-and-drop preview, before/after slider, loading/error states).

### Acceptance Criteria
- Complete frontend is functional with mock data and faithfully matches the Google Stitch designs.
- Frontend is verified before any backend work begins.

### Completion Checklist
- [x] Create `.gitignore` and initialize `client/` with Vite + React + Tailwind CSS
- [x] Configure Stitch design tokens and Google Fonts
- [x] Build shared components (`Navbar`, `Footer`, `GoogleSignInModal`, `BeforeAfterSlider`, `ProtectedRoute`)
- [x] Build `Landing.jsx`, `Dashboard.jsx`, `Editor.jsx` (all 5 tools + states), and `Pricing.jsx`
- [x] Configure routing and mock `AuthContext`
- [x] Verify responsive layouts and all UI states

---

## Phase 2: Backend Development and Authentication

### Objectives
Initialize the Node.js + Express.js backend inside `server/`, connect MongoDB Atlas with Mongoose, create all database models and middleware, implement Google OAuth + JWT (`HttpOnly` cookies), and connect frontend authentication and dashboard.

### Detailed Implementation Tasks
1. Initialize `server/` with `package.json`, `server.js`, `src/app.js`, and `server/.env.example`.
2. Connect MongoDB Atlas in `server/src/config/db.js` and define configurable defaults in `server/src/config/constants.js` (50 free credits, tool costs, credit packages).
3. Create Mongoose models in `server/src/models/`: `User.js`, `Image.js`, `Payment.js`, `CreditTransaction.js`.
4. Implement `errorMiddleware.js`, `authMiddleware.js` (JWT from `req.cookies.token`), CORS (`CLIENT_URL`, `credentials: true`), `cookie-parser`, and `helmet`.
5. Implement `authController.js` & `authRoutes.js`:
   - `GET /api/auth/google`
   - `GET /api/auth/google/callback` (upsert `User`, grant 50 free credits + `signup_bonus` `CreditTransaction` for new users, set `HttpOnly` JWT cookie, redirect to `CLIENT_URL/dashboard`)
   - `GET /api/auth/me` (protected)
   - `POST /api/auth/logout`
6. Connect frontend `AuthContext.jsx` and `authApi.js` to `/api/auth/me`, Google OAuth login, and logout.

### Required Dependencies
- **Backend (`server/`):** `express`, `mongoose`, `dotenv`, `cors`, `cookie-parser`, `helmet`, `jsonwebtoken`, `google-auth-library` (or `axios`), `morgan` (dev), `nodemon` (dev)
- **Frontend (`client/`):** `axios` (or native `fetch` with `credentials: 'include'`)

### Files & Folders to Create
- `server/package.json`, `server/server.js`, `server/.env.example`, `server/src/app.js`
- `server/src/config/db.js`, `server/src/config/constants.js`
- `server/src/models/User.js`, `Image.js`, `Payment.js`, `CreditTransaction.js`
- `server/src/middleware/authMiddleware.js`, `errorMiddleware.js`
- `server/src/controllers/authController.js`
- `server/src/routes/authRoutes.js`
- `client/src/services/authApi.js` (and update `client/src/context/AuthContext.jsx`)

### Functional Requirements
- Passwordless Google OAuth login and automatic account creation with 50 free credits.
- Session persistence via `HttpOnly` JWT cookies and protected route enforcement.

### Testing & Verification Steps
- Verify MongoDB Atlas connection on server startup.
- Test Google OAuth flow end-to-end; verify `User` and `CreditTransaction` (`signup_bonus`) in MongoDB.
- Verify `GET /api/auth/me` returns 401 when unauthenticated and 200 when authenticated.

### Acceptance Criteria
- Backend boots cleanly and connects to MongoDB Atlas.
- Google OAuth + `HttpOnly` JWT authentication works end-to-end with the frontend.

### Completion Checklist
- [x] Initialize `server/` and connect MongoDB Atlas
- [x] Create `User`, `Image`, `Payment`, and `CreditTransaction` models
- [x] Implement `authMiddleware.js` and `errorMiddleware.js`
- [x] Implement Google OAuth + JWT `HttpOnly` cookie flow
- [x] Connect frontend `AuthContext` and `Dashboard` to `/api/auth/me`

---

## Phase 3: Image Editing Integration

### Objectives
Integrate Cloudinary for image storage and transformations, verify and integrate ClearBackdrop API for AI background removal, implement image history/preview/download/deletion, and connect all 5 frontend editing tools.

### Detailed Implementation Tasks
1. Configure `multer` (memory storage, file type & size validation) in `uploadMiddleware.js`.
2. Configure Cloudinary SDK in `server/src/config/cloudinary.js` and `cloudinaryService.js` (upload, resize, compress, filters, format conversion, delete).
3. Verify official **ClearBackdrop API** documentation, then implement `clearBackdropService.js` for AI background removal.
4. Implement `imageController.js` & `imageRoutes.js`:
   - `POST /api/images/process`
   - `GET /api/images`
   - `DELETE /api/images/:id`
5. Connect `Editor.jsx` and `Dashboard.jsx` to `client/src/services/imageApi.js`.

### Required Dependencies
- **Backend (`server/`):** `cloudinary`, `multer`, `axios`, `form-data`

### Files & Folders to Create
- `server/src/config/cloudinary.js`
- `server/src/middleware/uploadMiddleware.js`
- `server/src/services/cloudinaryService.js`, `clearBackdropService.js`
- `server/src/controllers/imageController.js`
- `server/src/routes/imageRoutes.js`
- `client/src/services/imageApi.js` (and update `Editor.jsx`, `Dashboard.jsx`)

### Functional Requirements
- All 5 tools (`bg-remove`, `resize`, `compress`, `filter`, `convert`) process uploaded images and return downloadable Cloudinary URLs.
- Users can view and delete their image history.

### Testing & Verification Steps
- Test each of the 5 tools with sample JPG, PNG, and WebP files.
- Verify `Image` documents in MongoDB and assets in Cloudinary.
- Verify `DELETE /api/images/:id` removes both the DB record and Cloudinary asset.

### Acceptance Criteria
- All 5 image editing tools work end-to-end from the frontend.
- ClearBackdrop API integration is verified against official documentation.

### Completion Checklist
- [x] Configure `multer` upload validation
- [x] Implement `cloudinaryService.js`
- [x] Verify ClearBackdrop docs & implement `clearBackdropService.js`
- [x] Implement `/api/images/process`, `GET /api/images`, `DELETE /api/images/:id`
- [x] Connect `Editor.jsx` and `Dashboard.jsx` to backend APIs

---

## Phase 4: Credit System and Razorpay

### Objectives
Enforce atomic credit deductions on image processing, implement credit transaction history, and integrate Razorpay (Test Mode) for purchasing credit packages without duplicate transactions or negative balances.

### Detailed Implementation Tasks
1. Enforce credit pre-check and atomic `User.findOneAndUpdate({ _id, credits: { $gte: cost } }, { $inc: { credits: -cost } })` in `imageController.js` *only* after processing succeeds, logging `usage` in `CreditTransaction`.
2. Implement `creditController.js` & `creditRoutes.js` (`GET /api/credits/transactions`).
3. Configure Razorpay SDK in `server/src/config/razorpay.js`.
4. Implement `paymentController.js` & `paymentRoutes.js`:
   - `GET /api/payments/packages`
   - `POST /api/payments/create-order`
   - `POST /api/payments/verify` (HMAC-SHA256 signature verification + idempotent credit addition)
   - `POST /api/payments/webhook` (signature-verified `payment.captured` handler + idempotent credit addition)
   - `GET /api/payments/history`
5. Add Razorpay Checkout script to `client/index.html`, create `paymentApi.js`, and connect `Pricing.jsx` + `AuthContext` credit updates.

### Required Dependencies
- **Backend (`server/`):** `razorpay`
- **Frontend (`client/`):** Razorpay Checkout script (`https://checkout.razorpay.com/v1/checkout.js`)

### Files & Folders to Create
- `server/src/config/razorpay.js`
- `server/src/controllers/creditController.js`, `paymentController.js`
- `server/src/routes/creditRoutes.js`, `paymentRoutes.js`
- `client/src/services/paymentApi.js` (and update `client/index.html`, `Pricing.jsx`, `AuthContext.jsx`)

### Functional Requirements
- 2 credits deducted for AI background removal; 1 credit for all other tools; 0 deducted on failure.
- Razorpay Test Mode checkout adds package credits (50 / 150 / 500) atomically and idempotently.

### Testing & Verification Steps
- Test processing with 0 credits and with simulated API failure (no negative balance, no deduction on failure).
- Test Razorpay Test Mode payment success, failure, and duplicate `/verify` requests (credits added only once).

### Acceptance Criteria
- Atomic credit deductions and idempotent Razorpay credit additions work without race conditions.

### Completion Checklist
- [ ] Implement atomic credit deduction & `CreditTransaction` logging
- [ ] Implement `GET /api/credits/transactions`
- [ ] Implement Razorpay order creation, verification, webhook, and history
- [ ] Connect `Pricing.jsx` to Razorpay Test Mode Checkout
- [ ] Verify idempotency and insufficient-credit handling

---

## Phase 5: Testing and Bug Fixing

### Objectives
Test complete user workflows, authentication, all 5 image editing tools, credits, Razorpay payments, responsiveness, and security, and fix any identified bugs.

### Detailed Implementation Tasks
1. End-to-end test: Landing → Google OAuth → Dashboard → Editor (all 5 tools) → History Delete → Pricing → Razorpay Checkout → Logout.
2. Security audit: verify no secrets in `client/`, CORS restricted to `CLIENT_URL`, `HttpOnly` cookies, and input/file validation.
3. Cross-device responsiveness check (mobile, tablet, desktop) and bug fixes.

### Completion Checklist
- [ ] Test authentication and protected routes
- [ ] Test all 5 image editing tools
- [ ] Test credit deductions and Razorpay payment flows
- [ ] Test responsiveness and security
- [ ] Fix and verify all identified bugs

---

## Phase 6: Deployment

### Objectives
Prepare production environment variables, push to GitHub, deploy frontend on Vercel and backend on Render, configure production OAuth/cookies/CORS, and verify the live application.

### Detailed Implementation Tasks
1. Push repository to GitHub.
2. Deploy `server/` on **Render** with production environment variables (`NODE_ENV=production`, `CLIENT_URL`, `MONGODB_URI`, OAuth, Cloudinary, ClearBackdrop, Razorpay).
3. Deploy `client/` on **Vercel** (`VITE_API_BASE_URL`, `VITE_RAZORPAY_KEY_ID`).
4. Update Google Cloud Console OAuth authorized origins & callback URLs and ensure `HttpOnly` cookies use `secure: true, sameSite: 'none'` in production.
5. Verify the live deployed application end-to-end.

### Completion Checklist
- [ ] Push project to GitHub
- [ ] Deploy backend on Render
- [ ] Deploy frontend on Vercel
- [ ] Configure production OAuth, cookies, and CORS
- [ ] Verify live deployed application end-to-end

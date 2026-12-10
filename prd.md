# PixelAI — Product Requirements Document (PRD)

**Version:** 1.0 (MVP)  
**Date:** December 5, 2026  
**Project Name:** PixelAI  
**Status:** Phase 1 — Planning & Documentation  

---

## 1. Product Overview

**PixelAI** is a modern, full-stack AI-powered image editing SaaS platform. It enables users to upload, edit, process, and download images through an intuitive web interface. Key capabilities include AI background removal, image resizing, compression, filters, and format conversion.

The platform features passwordless Google OAuth authentication, a credit-based usage model with 10 free starter credits, image processing history, and online credit purchases via Razorpay (Test Mode).

---

## 2. Project Objectives

- Deliver a clean, beginner-friendly, and responsive image editing SaaS MVP.
- Provide fast, reliable image transformations powered by Cloudinary and ClearBackdrop API.
- Implement a secure, idempotent credit system that prevents negative balances and duplicate deductions.
- Support seamless monetization through Razorpay credit packages with server-side verification and webhook handling.
- Maintain a modular, maintainable codebase suitable for iterative "vibe coding" across 8 structured phases.

---

## 3. Target Audience

- **Content Creators & Social Media Managers:** Need quick background removal, resizing, and format optimization for posts and thumbnails.
- **E-Commerce Sellers:** Require clean product images with transparent or removed backgrounds and compressed file sizes.
- **Developers & Designers:** Need fast format conversion (JPG, PNG, WebP), compression, and basic adjustments without opening heavy desktop software.
- **General Users:** Looking for a free-to-start, zero-learning-curve online image editor.

---

## 4. Final Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React.js (Vite) + Tailwind CSS |
| **Backend** | Node.js + Express.js |
| **Database** | MongoDB Atlas + Mongoose |
| **Authentication** | Google OAuth + JWT (HttpOnly Cookies) |
| **Image Storage** | Cloudinary |
| **AI Background Removal** | ClearBackdrop API |
| **Image Resizing, Compression, Filters, Format Conversion** | Cloudinary |
| **Payment Gateway** | Razorpay (Test Mode) |
| **Frontend Deployment** | Vercel |
| **Backend Deployment** | Render |
| **UI/UX Design** | Google Stitch |
| **Development** | Google Antigravity |

---

## 5. Functional Requirements

1. **Authentication:** Users can sign in with Google directly from the landing page. New users are automatically provisioned with an account and 50 free credits.
2. **Image Upload & Processing:** Users can drag-and-drop or select images and apply:
   - AI Background Removal (2 credits)
   - Resizing with custom width/height (1 credit)
   - Compression with adjustable quality (1 credit)
   - Filters: brightness, contrast, saturation, grayscale, sepia, blur (1 credit)
   - Format conversion: JPG, PNG, WebP (1 credit)
3. **Preview & Download:** Users can compare original vs. processed images side-by-side (or slider) and download the processed result.
4. **History Management:** Users can view their past processed images and delete images from their history.
5. **Credit Management:** Credits are deducted only upon successful processing. Users cannot process images if their balance is insufficient.
6. **Payments:** Users can purchase credit packages via Razorpay, view payment history, and receive automatic credit updates upon verified payment.

---

## 6. Non-Functional Requirements

- **Performance:** UI interactions should feel instantaneous; image processing endpoints should provide clear loading states and handle timeouts gracefully.
- **Security:** All sensitive API keys (Cloudinary, ClearBackdrop, Razorpay, JWT secret, Google OAuth secret) must remain strictly on the backend. Authentication tokens must use `HttpOnly`, `Secure` (in production), `SameSite` cookies.
- **Reliability:** Credit deductions and Razorpay credit additions must be atomic and idempotent to prevent race conditions or double-charging/double-crediting.
- **Responsiveness:** Full usability across desktop, tablet, and mobile viewports.
- **Maintainability:** Clean separation of concerns (routes, controllers, services, models, middleware) and configurable MVP defaults (pricing, credit costs).

---

## 7. Core Features

### 7.1 Authentication
- "Continue with Google" OAuth flow.
- Automatic account creation on first login.
- JWT-based session management stored in `HttpOnly` cookies.
- Protected frontend routes and backend API middleware.
- Logout functionality clearing the session cookie.

### 7.2 Image Editing Tools
- **AI Background Removal:** Powered by ClearBackdrop API.
- **Image Resizing:** Custom width and height dimensions via Cloudinary.
- **Image Compression:** Adjustable quality slider (e.g., 10–100%) via Cloudinary.
- **Image Filters:** Brightness, contrast, saturation, grayscale, sepia, and blur via Cloudinary transformations.
- **Format Conversion:** Convert between `JPG`, `PNG`, and `WebP` via Cloudinary.
- **Comparison & Download:** Interactive before-and-after preview and direct file download.
- **History & Deletion:** View recent/all processed images and delete entries (including Cloudinary cleanup).

### 7.3 Credit System
- **Welcome Bonus:** 50 free credits for every new user (configurable).
- **Operation Costs (Configurable MVP Defaults):**
  - AI Background Removal: **2 credits**
  - Resizing, Compression, Filters, Format Conversion: **1 credit**
- **Safeguards:**
  - Deduct credits *only* after the image processing operation succeeds.
  - Prevent negative balances (pre-check before processing + atomic DB update).
  - Prevent duplicate deductions for the same operation.
  - Maintain a full `CreditTransaction` audit log.

### 7.4 Payment System (Razorpay Test Mode)
- **Credit Packages (Configurable MVP Defaults):**
  - **Starter:** ₹99 for 50 credits
  - **Pro:** ₹199 for 150 credits
  - **Premium:** ₹499 for 500 credits
- **Workflow:**
  - Secure server-side Razorpay order creation.
  - Server-side payment signature verification.
  - Razorpay webhook handling for asynchronous confirmation.
  - Idempotency check so credits cannot be added twice for the same `razorpay_payment_id` or `razorpay_order_id`.
  - Payment history view for users.

---

## 8. Page-Wise Requirements

Keep the application focused and minimal—no unnecessary pages.

1. **Landing Page (`/`)**
   - **Navbar:** Brand logo, navigation links (Tools, Pricing, FAQ), and "Continue with Google" CTA (or "Go to Dashboard" if authenticated).
   - **Hero Section:** Value proposition, primary CTA ("Continue with Google" / "Start Editing Free").
   - **Editing Tools Showcase:** Overview of the 5 core tools.
   - **Before & After Demonstration:** Visual comparison example.
   - **How It Works:** 3-step flow (Upload → Edit → Download).
   - **Pricing Section:** Overview of the 3 credit packages.
   - **FAQ Section:** Common questions about credits, formats, and payments.
   - **Footer:** Links and copyright.

2. **Dashboard (`/dashboard`)** — *Protected*
   - Available credits balance card + quick link to Pricing.
   - Processed image statistics (total images processed, credits used).
   - Quick-launch cards for each editing tool.
   - Recent image history grid with preview, tool used, date, download, and delete actions.
   - User profile summary (name, email, avatar) and logout button.

3. **Image Editor (`/editor` or `/editor/:tool`)** — *Protected*
   - Tool selection tabs/sidebar (Background Removal, Resize, Compress, Filters, Convert).
   - Drag-and-drop image upload zone (with file type & size validation).
   - Dynamic editing controls based on the selected tool.
   - Credit cost indicator for the selected operation.
   - Processing/loading state.
   - Before-and-after preview comparison.
   - Download processed image button.

4. **Pricing Page (`/pricing`)** — *Protected / Accessible*
   - Display of Starter (₹99 / 50 credits), Pro (₹199 / 150 credits), and Premium (₹499 / 500 credits) packages.
   - "Buy Now" button triggering Razorpay Checkout.
   - Payment success/failure feedback modal or toast.
   - Recent payment history table.

---

## 9. Complete User Workflow

1. **Discovery & Sign-In:** User visits the Landing Page → clicks "Continue with Google" → authenticates via Google OAuth → backend creates/fetches user, sets JWT `HttpOnly` cookie, and redirects to `/dashboard` with 50 free credits.
2. **Editing:** User selects a tool from Dashboard or navigates to `/editor` → uploads an image → adjusts tool parameters → clicks "Process Image".
3. **Processing & Deduction:** Backend verifies credit balance → processes image via ClearBackdrop or Cloudinary → uploads/stores result → atomically deducts credits and logs `CreditTransaction` → returns processed image URL.
4. **Review & Download:** User compares before-and-after in the editor → downloads the processed image.
5. **Top-Up:** When credits run low, user visits `/pricing` → selects a package → completes Razorpay Test Mode checkout → backend verifies signature/webhook → credits are added idempotently.

---

## 10. System Architecture

```text
+-------------------+       HTTPS / Cookies       +------------------------+
|   React (Vite)    | <-------------------------> |   Express.js Backend   |
|  Tailwind CSS     |                             |   (Node.js on Render)  |
|   (on Vercel)     |                             +-----------+------------+
+-------------------+                                         |
                                      +-----------------------+-----------------------+
                                      |                       |                       |
                                      v                       v                       v
                          +-------------------+   +-------------------+   +-------------------+
                          |  MongoDB Atlas    |   |    Cloudinary     |   |  ClearBackdrop    |
                          |  (Mongoose ODM)   |   | (Storage & Edits) |   | (AI BG Removal)   |
                          +-------------------+   +-------------------+   +-------------------+
                                                              |
                                                              v
                                                  +-------------------+
                                                  |     Razorpay      |
                                                  |  (Orders/Webhook) |
                                                  +-------------------+
```

---

## 11. Database Schemas (Mongoose)

### 11.1 `User`
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `googleId` | String | Required, Unique, Indexed |
| `name` | String | Required |
| `email` | String | Required, Unique |
| `avatar` | String | Optional URL |
| `credits` | Number | Default: `10`, Min: `0` |
| `createdAt` | Date | Auto-generated |
| `updatedAt` | Date | Auto-generated |

### 11.2 `Image`
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `userId` | ObjectId | Ref: `User`, Required, Indexed |
| `originalUrl` | String | Required (Cloudinary URL) |
| `processedUrl` | String | Required (Cloudinary URL) |
| `cloudinaryPublicId` | String | Required (for deletion) |
| `toolUsed` | String | Enum: `['bg-remove', 'resize', 'compress', 'filter', 'convert']` |
| `parameters` | Mixed | JSON object of applied settings |
| `creditsUsed` | Number | Required |
| `createdAt` | Date | Auto-generated |

### 11.3 `Payment`
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `userId` | ObjectId | Ref: `User`, Required, Indexed |
| `razorpayOrderId` | String | Required, Unique |
| `razorpayPaymentId` | String | Unique, Sparse (populated on capture) |
| `razorpaySignature` | String | Optional |
| `packageId` | String | Enum: `['starter', 'pro', 'premium']` |
| `amount` | Number | In paise (e.g., `9900` for ₹99) |
| `creditsAdded` | Number | Required |
| `status` | String | Enum: `['created', 'paid', 'failed']`, Default: `'created'` |
| `createdAt` | Date | Auto-generated |
| `updatedAt` | Date | Auto-generated |

### 11.4 `CreditTransaction`
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `userId` | ObjectId | Ref: `User`, Required, Indexed |
| `type` | String | Enum: `['signup_bonus', 'usage', 'purchase', 'refund']` |
| `amount` | Number | Positive for additions, negative for deductions |
| `balanceAfter` | Number | Snapshot of user's balance after transaction |
| `referenceId` | String | Optional (`Image._id` or `Payment._id`) |
| `description` | String | Human-readable note |
| `createdAt` | Date | Auto-generated |

---

## 12. REST API Endpoints

### 12.1 Authentication (`/api/auth`)
- `GET /api/auth/google` — Redirects to Google OAuth consent screen.
- `GET /api/auth/google/callback` — Handles OAuth callback, creates/updates user, sets `HttpOnly` JWT cookie, redirects to frontend.
- `GET /api/auth/me` — *(Protected)* Returns current authenticated user profile and credit balance.
- `POST /api/auth/logout` — Clears the `HttpOnly` JWT cookie.

### 12.2 Image Processing & History (`/api/images`)
- `POST /api/images/process` — *(Protected)* Accepts multipart image upload + tool type + parameters; validates credits; processes image; deducts credits; returns saved `Image` record.
- `GET /api/images` — *(Protected)* Returns paginated/recent image history for the authenticated user.
- `DELETE /api/images/:id` — *(Protected)* Deletes image record from MongoDB and removes asset from Cloudinary.

### 12.3 Credits (`/api/credits`)
- `GET /api/credits/transactions` — *(Protected)* Returns the user's `CreditTransaction` history.

### 12.4 Payments (`/api/payments`)
- `GET /api/payments/packages` — Returns configured credit packages.
- `POST /api/payments/create-order` — *(Protected)* Creates a Razorpay order and a `Payment` record with status `'created'`.
- `POST /api/payments/verify` — *(Protected)* Verifies Razorpay signature, updates `Payment` to `'paid'`, and atomically adds credits.
- `POST /api/payments/webhook` — *(Public, Signature-Verified)* Handles Razorpay `payment.captured` events idempotently.
- `GET /api/payments/history` — *(Protected)* Returns the user's past payments.

---

## 13. Authentication and Authorization Flow

1. Frontend initiates login by navigating to `GET /api/auth/google`.
2. Backend exchanges authorization code for Google profile (`googleId`, `email`, `name`, `avatar`).
3. Backend upserts `User` in MongoDB. If new user, initializes `credits: 10` and logs a `signup_bonus` `CreditTransaction`.
4. Backend signs a JWT containing `userId` and sets it in an `HttpOnly`, `SameSite=Lax` (or `None` + `Secure` for cross-origin production) cookie.
5. Protected backend routes use `authMiddleware` to verify the JWT from `req.cookies.token` and attach `req.user`.
6. Frontend checks `GET /api/auth/me` on app load to hydrate auth state and guard protected routes.

---

## 14. Image Processing Workflow

1. **Validation:** `authMiddleware` verifies user; `multer` (memory storage) validates file type (JPG/PNG/WebP) and size limit (e.g., 10 MB).
2. **Credit Pre-Check:** Backend checks `user.credits >= requiredCredits` (2 for `bg-remove`, 1 for others). If insufficient, returns `402 Payment Required` or `400 Bad Request`.
3. **Upload Original:** Original image buffer is uploaded to Cloudinary.
4. **Transform:**
   - **If `bg-remove`:** Backend calls **ClearBackdrop API** with the image, receives the background-removed output, and uploads the result to Cloudinary. *(Note: Exact ClearBackdrop API endpoints, headers, and response formats must be verified against official ClearBackdrop documentation during Phase 5 integration.)*
   - **If `resize`, `compress`, `filter`, or `convert`:** Backend applies Cloudinary transformation parameters and generates/stores the processed image URL.
5. **Finalize:** Only after the processed image is successfully generated and stored:
   - Atomically deduct credits from `User`.
   - Create `Image` document.
   - Create `CreditTransaction` document.
6. **Response:** Return `{ image, remainingCredits }` to the frontend.

---

## 15. Credit Management Logic

- **Atomic Deduction:** Use MongoDB conditional update:
  ```js
  User.findOneAndUpdate(
    { _id: userId, credits: { $gte: cost } },
    { $inc: { credits: -cost } },
    { new: true }
  )
  ```
  If the result is `null`, the user had insufficient credits (prevents race conditions and negative balances).
- **No Deduction on Failure:** If ClearBackdrop or Cloudinary throws an error, the deduction step is never executed.
- **Configurable Costs:** Store credit costs in a central backend config/constants file so they can be adjusted without touching business logic.

---

## 16. Razorpay Payment Workflow

1. **Order Creation:** User selects a package (`starter`, `pro`, `premium`) → Frontend calls `POST /api/payments/create-order` → Backend looks up package price server-side, creates Razorpay order, saves `Payment` (`status: 'created'`), and returns `orderId`, `amount`, `currency`, and `keyId`.
2. **Checkout:** Frontend opens Razorpay Checkout modal using `orderId`.
3. **Verification:** On checkout success, frontend sends `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature` to `POST /api/payments/verify`.
4. **Idempotent Credit Update:**
   - Backend verifies HMAC-SHA256 signature using `RAZORPAY_KEY_SECRET`.
   - Backend atomically updates `Payment` where `{ razorpayOrderId, status: { $ne: 'paid' } }` to `status: 'paid'`.
   - **Only if** the `Payment` document was transitioned from `'created'` to `'paid'` does the backend increment `User.credits` and log a `CreditTransaction`.
5. **Webhook Backup:** `POST /api/payments/webhook` verifies `x-razorpay-signature` and runs the same idempotent transition, ensuring credits are granted even if the user closes the browser before `/verify` completes.

---

## 17. Recommended Frontend and Backend Folder Structure

### Frontend (`client/`)
```text
client/
├── public/
├── src/
│   ├── components/       # Reusable UI (Navbar, Footer, BeforeAfterSlider, ProtectedRoute)
│   ├── context/          # AuthContext
│   ├── pages/            # Landing.jsx, Dashboard.jsx, Editor.jsx, Pricing.jsx
│   ├── services/         # Axios/fetch API wrappers (authApi, imageApi, paymentApi)
│   ├── utils/            # Formatters, constants
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

### Backend (`server/`)
```text
server/
├── src/
│   ├── config/           # db.js, cloudinary.js, razorpay.js, constants.js
│   ├── controllers/      # authController.js, imageController.js, paymentController.js, creditController.js
│   ├── middleware/       # authMiddleware.js, uploadMiddleware.js, errorMiddleware.js
│   ├── models/           # User.js, Image.js, Payment.js, CreditTransaction.js
│   ├── routes/           # authRoutes.js, imageRoutes.js, paymentRoutes.js, creditRoutes.js
│   ├── services/         # clearBackdropService.js, cloudinaryService.js
│   └── app.js
├── server.js
└── package.json
```

---

## 18. Required Environment Variables

### Backend (`server/.env`)
- `PORT` — Server port (e.g., `5000`)
- `NODE_ENV` — `development` | `production`
- `CLIENT_URL` — Frontend origin for CORS & OAuth redirects
- `MONGODB_URI` — MongoDB Atlas connection string
- `JWT_SECRET` — Strong secret for signing JWTs
- `GOOGLE_CLIENT_ID` — Google OAuth Client ID
- `GOOGLE_CLIENT_SECRET` — Google OAuth Client Secret
- `GOOGLE_CALLBACK_URL` — OAuth callback URL
- `CLOUDINARY_CLOUD_NAME` — Cloudinary cloud name
- `CLOUDINARY_API_KEY` — Cloudinary API key
- `CLOUDINARY_API_SECRET` — Cloudinary API secret
- `CLEARBACKDROP_API_KEY` — ClearBackdrop API key
- `RAZORPAY_KEY_ID` — Razorpay Test Key ID
- `RAZORPAY_KEY_SECRET` — Razorpay Test Key Secret
- `RAZORPAY_WEBHOOK_SECRET` — Razorpay Webhook Secret

### Frontend (`client/.env`)
- `VITE_API_BASE_URL` — Backend API base URL
- `VITE_RAZORPAY_KEY_ID` — Razorpay Test Key ID (public)

---

## 19. Security Requirements

- **Zero Client-Side Secrets:** Never expose Cloudinary, ClearBackdrop, Razorpay Secret, or JWT secrets to the frontend.
- **CORS:** Restrict `Access-Control-Allow-Origin` to `CLIENT_URL` with `credentials: true`.
- **Cookie Security:** `httpOnly: true`, `secure: true` in production, `sameSite: 'none'` (if frontend/backend are on different domains like Vercel + Render).
- **Input Validation:** Validate file MIME types, file sizes, and numeric parameters (e.g., resize dimensions, quality 1–100).
- **Webhook Verification:** Always verify Razorpay webhook signatures using raw request body.

---

## 20. Error Handling

- Centralized Express error-handling middleware returning consistent JSON: `{ success: false, message, code }`.
- Graceful handling of third-party API failures (Cloudinary / ClearBackdrop timeouts or rate limits) without deducting user credits.
- Frontend displays user-friendly toast/alert messages for network errors, insufficient credits, and invalid file types.

---

## 21. Testing Requirements

- **Authentication:** Verify Google OAuth login, new user 10-credit provisioning, protected route blocking, and logout.
- **Image Processing:** Test each tool (BG removal, resize, compress, filters, format convert) and verify credit deduction only on success.
- **Credit Safeguards:** Test insufficient credit rejection and concurrent requests to ensure no negative balance.
- **Payments:** Test Razorpay Test Mode order creation, signature verification, webhook handling, and duplicate payment idempotency.
- **UI/UX:** Verify responsiveness on mobile, tablet, and desktop.

---

## 22. Deployment Strategy

- **Frontend (Vercel):** Connect GitHub repository, set root directory to `client/`, configure `VITE_API_BASE_URL` and `VITE_RAZORPAY_KEY_ID`, and deploy.
- **Backend (Render):** Connect GitHub repository, set root directory to `server/`, configure all backend environment variables, and deploy as a Web Service.
- **Database (MongoDB Atlas):** Whitelist Render IP/network access and configure `MONGODB_URI`.

---

## 23. Phase-Wise Development Roadmap

1. **Phase 1:** Project planning and PRD (`prd.md`).
2. **Phase 2:** UI/UX design using Google Stitch (saved in `design-preference/`).
3. **Phase 3:** Frontend development using mock data.
4. **Phase 4:** Backend development and Google OAuth + JWT authentication.
5. **Phase 5:** Image editing API integrations (Cloudinary & ClearBackdrop).
6. **Phase 6:** Credit system and Razorpay Test Mode integration.
7. **Phase 7:** End-to-end testing and bug fixing.
8. **Phase 8:** Deployment using Vercel and Render.

---

## 24. MVP Acceptance Criteria

- Users can sign in with Google from the landing page and receive 50 free credits.
- All 5 image editing tools work end-to-end with before-and-after preview and download.
- Credits are accurately deducted (2 for BG removal, 1 for others) only on successful operations.
- Users can view and delete their image history.
- Users can purchase credit packages via Razorpay Test Mode without duplicate credit additions.
- Application is responsive, clean, and deployed on Vercel + Render.

---

## 25. Out-of-Scope Features

- Email/password authentication.
- Batch/bulk image processing.
- Video editing or generative AI image creation (text-to-image).
- Subscription/recurring billing (one-time credit packages only for MVP).
- Team/organization workspaces or role-based access control.

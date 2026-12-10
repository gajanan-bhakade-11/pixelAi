# PixelAI

PixelAI is a web-based image editing studio for creators and small businesses. It brings common image preparation tools together in one place, with a simple credit system and a before-and-after preview.

**Live app:** [https://pixelai-2.onrender.com/](https://pixelai-2.onrender.com/)

## Features

- Remove image backgrounds with AI.
- Resize and compress images.
- Apply image filters and convert between formats.
- Compare original and processed images before downloading.
- Sign in with Google. New accounts receive 50 credits.
- Purchase additional credit packages through Razorpay.

Background removal, image storage, and payments depend on their respective external service credentials.

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express, MongoDB with Mongoose
- **Integrations:** Google OAuth, Cloudinary, ClearBackdrop, Razorpay

## Run locally

### Requirements

- Node.js and npm
- MongoDB connection string
- Google OAuth credentials for sign-in
- Service credentials for any external integrations you want to use

### Configure environment files

From the project root, copy the example files:

```powershell
Copy-Item client\.env.example client\.env
Copy-Item server\.env.example server\.env
```

Set the following values in `server/.env`:

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `GOOGLE_CALLBACK_URL` | OAuth callback; locally use `http://localhost:5000/api/auth/google/callback` |
| `CLIENT_URL` | Frontend origin; locally use `http://localhost:5174` |

Add your own credentials to the Cloudinary, ClearBackdrop, and Razorpay variables in `server/.env` to enable those integrations. Set `VITE_API_URL` in `client/.env` to `http://localhost:5000/api` for local development.

In the Google Cloud OAuth client settings, add the callback URL above as an authorized redirect URI.

### Install and start

Open two terminals from the project root.

In the first terminal, start the backend:

```powershell
cd server
npm install
npm run dev
```

In the second terminal, start the frontend:

```powershell
cd client
npm install
npm run dev
```

Open [http://localhost:5174](http://localhost:5174). The backend health endpoint is [http://localhost:5000/api/health](http://localhost:5000/api/health).

## Credits

- New accounts start with 50 credits.
- Background removal costs 2 credits per image.
- Resizing, compression, filters, and format conversion cost 1 credit each.

## Keep credentials private

Use your own service credentials in local `.env` files. Do not commit `.env` files or paste secrets into source code; only the `.env.example` templates belong in the repository.

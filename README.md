# TaskFlow Pro

A full-stack SaaS application for team task management, built with React, Node.js, Express, and MongoDB.

## Features

- User authentication with JWT (HTTP-only cookies)
- Task CRUD operations with status and priority tracking
- Stripe subscription integration
- Responsive dashboard with task statistics
- Protected routes and role-based access
- Modern UI with Tailwind CSS

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios
- shadcn/ui components

### Backend
- Node.js
- Express
- MongoDB with Mongoose
- JWT authentication
- bcrypt for password hashing
- Stripe for payments

## Project Structure

```
/
├── backend/           # Node.js + Express + MongoDB backend
│   ├── config/        # Database configuration
│   ├── controllers/   # Route controllers
│   ├── middleware/    # Auth and error handling
│   ├── models/        # Mongoose models
│   ├── routes/        # API routes
│   └── server.js      # Entry point
├── src/               # React frontend
│   ├── components/    # React components
│   ├── context/       # Auth context
│   ├── lib/           # Utilities
│   └── pages/         # Page components
└── README.md
```

## Environment Variables

### Backend (.env)

Create a `.env` file in the `/backend` directory:

```
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_jwt_secret_key_here
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
FRONTEND_URL=http://localhost:8080
PORT=5000
```

### Frontend (.env)

Create a `.env` file in the root directory:

```
VITE_API_URL=http://localhost:5000/api
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB running locally or MongoDB Atlas account
- Stripe account for payments

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with required variables (see above)

4. Start development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. From the root directory, install dependencies:
```bash
npm install
```

2. Create `.env` file with required variables (see above)

3. Start development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:8080`

## Running in Production

### Backend

1. Build and start:
```bash
cd backend
npm start
```

### Frontend

1. Build the application:
```bash
npm run build
```

2. The built files will be in the `dist/` directory, ready to deploy to any static hosting service (Vercel, Netlify, etc.)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Tasks (Protected)
- `GET /api/tasks` - Get all tasks for user
- `POST /api/tasks` - Create new task
- `GET /api/tasks/:id` - Get single task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Stripe (Protected)
- `POST /api/stripe/create-checkout-session` - Create subscription checkout
- `POST /api/stripe/webhook` - Handle Stripe webhooks

## Deployment Notes

### Backend (Render/Railway/Heroku)
- Set all environment variables
- Ensure MongoDB connection string is configured
- Configure Stripe webhook endpoint in Stripe dashboard

### Frontend (Vercel/Netlify)
- Set `VITE_API_URL` to your production backend URL
- Ensure CORS is configured on backend to allow frontend domain

## Development

- Backend uses `nodemon` for auto-reload during development
- Frontend uses Vite's HMR for instant updates
- All API calls from frontend use `withCredentials: true` for cookie-based auth

## License

MIT

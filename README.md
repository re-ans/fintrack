# Expense Tracker

A full-stack expense tracking application built with React and Node.js.

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `backend` directory with the following variables:
```
MONGO_URI=your_mongodb_connection_string_here
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
CLIENT_URL=http://localhost:5173
```

4. Start the development server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend/expense-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `frontend/expense-tracker` directory:
```
VITE_API_BASE_URL=http://localhost:8000
```

4. Start the development server:
```bash
npm run dev
```

## Environment Variables

### Backend (.env)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT token generation
- `PORT` - Server port (default: 5000)
- `CLIENT_URL` - Frontend URL for CORS (default: http://localhost:5173)

### Frontend (.env)
- `VITE_API_BASE_URL` - Backend API URL (default: http://localhost:8000)

## Deployment

### Backend Deployment (Render/Railway)
1. Set environment variables in your hosting platform
2. Build command: `npm start`
3. Start command: `npm start`

### Frontend Deployment (Vercel/Netlify)
1. Set environment variable: `VITE_API_BASE_URL` to your backend URL
2. Build command: `npm run build`
3. Output directory: `dist`

## Notes
- Never commit `.env` files to Git
- Use `.env.example` files as templates
- Update `VITE_API_BASE_URL` in production to point to your deployed backend


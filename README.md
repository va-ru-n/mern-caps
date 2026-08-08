# HackHub - MERN Hackathon Management Platform

HackHub is a MERN stack project built for the hackathon management platform brief. The main goal of the project is to solve a common college problem where hackathons are managed using many separate tools like Google Forms, WhatsApp, spreadsheets, email, and drive links.

This project puts the complete flow into one platform.

Supported roles:

- Administrator
- Organizer
- Participant
- Judge

## Features Covered

- JWT authentication
- Role-based authorization
- Separate dashboards for all roles
- Hackathon CRUD
- Registration approval flow
- Team creation and joining
- Project submission module
- Judge evaluation module
- Leaderboard
- Search and filters
- Responsive UI

## Project Structure

```text
MERN_caps/
  backend/
    src/
      config/
      controllers/
      data/
      middleware/
      models/
      routes/
      utils/
  frontend/
    src/
      api/
      components/
      context/
      layouts/
      pages/
      utils/
```

## Tech Stack

### Frontend

- React
- React Router DOM
- Axios
- Tailwind CSS
- Vite

### Backend

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT
- bcryptjs
- Multer

## Main Modules

### Authentication

- Signup
- Login
- Protected routes
- Profile update

### Administrator

- View all users
- Block and unblock users
- Access platform stats
- Manage platform records

### Organizer

- Create hackathons
- Manage hackathons
- Assign judges
- Publish results
- View registrations, teams, and submissions

### Participant

- Register for hackathons
- Create team
- Join team
- Submit project
- View results

### Judge

- View assigned projects
- Score submissions
- Add feedback
- Submit evaluation

## Backend Setup

1. Open terminal in `backend`
2. Create `.env` from `.env.example`
3. Install dependencies

```powershell
cd backend
npm.cmd install
```

4. Run backend

```powershell
npm.cmd run dev
```

Backend default URL:

```text
http://localhost:5000
```

## Frontend Setup

1. Open terminal in `frontend`
2. Create `.env` if needed

```env
VITE_API_URL=http://localhost:5000/api
```

3. Install dependencies

```powershell
cd frontend
npm.cmd install
```

4. Run frontend

```powershell
npm.cmd run dev
```

Frontend default URL:

```text
http://localhost:5173
```

## Seed Data

To insert demo data:

```powershell
cd backend
npm.cmd run seed
```

Demo accounts:

- `admin@hackhub.com` / `Password123`
- `organizer@hackhub.com` / `Password123`
- `judge@hackhub.com` / `Password123`
- `participant1@hackhub.com` / `Password123`

## Deployment

Frontend and backend can be deployed separately.

## Deploy Backend

Recommended options:

- Render
- Railway
- VPS with PM2

Steps:

1. Push code to GitHub
2. Create MongoDB Atlas database
3. Deploy the `backend` folder
4. Add environment variables

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_strong_secret
CLIENT_URL=https://your-frontend-domain.com
```

5. Install and start commands

```powershell
npm.cmd install
npm.cmd start
```

Example backend URL:

```text
https://your-backend-service.onrender.com/api
```

## Deploy Frontend

Recommended options:

- Vercel
- Netlify
- Render Static Site

Steps:

1. Deploy the `frontend` folder
2. Add environment variable

```env
VITE_API_URL=https://your-backend-service.onrender.com/api
```

3. Build commands

```powershell
npm.cmd install
npm.cmd run build
```

4. Output directory

```text
dist
```

## Suggested Setup

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

This setup is simple and practical for a student MERN project.

## Important Notes

- Update `CLIENT_URL` in backend env after frontend deployment
- Make sure MongoDB Atlas network access is configured properly
- Keep `JWT_SECRET` private
- For production file uploads, Cloudinary or similar storage is better than local-only file storage

## Submission Checklist

- GitHub repository
- Frontend deployment
- Backend deployment
- MongoDB Atlas connection
- README included
- Demo users tested

## Next Step

Install dependencies, run the seed script, test each role locally, and then deploy frontend and backend separately.

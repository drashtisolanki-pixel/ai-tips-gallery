# AI Tps Gallery

A Full-stack web application where users can explore AI Tips.
Admins can add, edit, and delete tips.Users can view tips only .

## Tech Stack 
-- Frontend: React + vite
-- Backend: FastAPI 
-- Database: PostgreSQL
-- Authenticatio: JWT
-- ORM: SQLAlchemy

## Features
- User authentication (Login/SignUp)
- JWT-Based authorization
- Role-based acces control (Admin/User)
- Add , edit , delete Ai Tips (Admin)
- Public tips , listing
- Pagination , search and filter
- protected routes(Frontend & Backend)

## Project structure
frontend/
backend/

# How to run locally 
  ### Backend 
   -- bash 
       cd backend 
       uvicorn app.main:app --reload

  ### Frontend 
     -- bash 
          cd frontend 
          npm install
          npm run dev
          

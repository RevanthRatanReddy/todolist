# Complete To-Do List Application

This is a full-stack To-Do List application built with React (Vite) and NestJS.

## Technology Stack

- **Frontend**: React, Vite, Axios
- **Backend**: NestJS, Mongoose
- **Database**: MongoDB

## Prerequisites

- Node.js (v16+)
- MongoDB (running locally on port 27017)

## Setup and Installation

### Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   - A `.env` file should be present with `MONGO_URI` and `PORT`.
   - Sample content:
     ```
     MONGO_URI=mongodb://localhost:27017/todo-app
     PORT=3000
     ```
4. Start the server:
   ```bash
   npm run start:dev
   ```
   The API will run at `http://localhost:3000`.

### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   - A `.env` file should be present with `VITE_API_URL`.
   - Sample content:
     ```
     VITE_API_URL=http://localhost:3000
     ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   The application will generally run at `http://localhost:5173`.

## API Endpoints

- `POST /todos`: Create a new todo
- `GET /todos`: Get all todos
- `GET /todos/:id`: Get a single todo
- `PATCH /todos/:id`: Update a todo (mark as completed, update title/desc)
- `DELETE /todos/:id`: Delete a todo

## Features

- Create, Read, Update, Delete todos.
- Toggle completion status.
- Real-time UI updates.

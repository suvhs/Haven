# Property Listing Application

This is a full-stack web application that allows users to register, log
in, browse property listings, and save properties as favorites. The
project demonstrates a complete flow from frontend UI to backend APIs
with authentication and database integration.

## Tech Stack

Frontend: - React (Vite) - Context API for state management

Backend: - Node.js - Express.js

Database: - MongoDB (Mongoose)

Authentication: - JSON Web Tokens (JWT)

## Features

-   User registration and login
-   Secure authentication using JWT
-   Browse property listings
-   Add and remove properties from favorites
-   User-specific dashboard
-   Protected routes for authenticated users

## Application Flow

Authentication: Users register with their details, which are stored in
the database. On login, a JWT token is generated and used for
authenticated requests.

Frontend: The React frontend manages state using Context API and
provides pages for login, registration, dashboard, and property
listings.

Backend: The backend is built with Express and provides REST APIs. JWT
middleware is used to protect routes. MongoDB stores user and favorite
data.

Favorites: Users can save properties to their favorites, which are
stored and retrieved from the database.

## Project Structure

frontend/ src/ components/ pages/ context/ api.js App.jsx

backend/ config/ models/ routes/ middleware/ server.js

## Setup Instructions

Clone the repository:

git clone https://github.com/your-username/your-repo-name.git cd
your-repo-name

Backend setup:

cd backend npm install

Create a .env file:

MONGO_URI=your_mongodb_connection_string JWT_SECRET=your_secret_key
PORT=5005

Run backend:

node server.js

Frontend setup:

cd frontend npm install npm run dev

## API Endpoints

Authentication: POST /auth/register POST /auth/login

Favorites: GET /favourites POST /favourites DELETE /favourites/:id

## Improvements

-   Add property CRUD functionality
-   Implement search and filters
-   Add image upload support
-   Improve UI/UX
-   Deploy application

## Author
Shubham Acharya

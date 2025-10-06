PassMan - A MERN Stack Password Manager

PassMan is a secure and user-friendly password manager built with the MERN stack (MongoDB, Express, React, Node.js). It allows users to save, edit, and manage their website credentials in one place.
Features

    CRUD Functionality: Create, Read, Update, and Delete passwords.

    Secure by Default: Passwords are hidden by default and can be revealed with a click.

    Copy to Clipboard: Easily copy usernames and passwords.

    Responsive Design: A clean, mobile-first interface built with Tailwind CSS.

    Full-Stack Architecture: A robust backend API built with Express and MongoDB.

Tech Stack

    Frontend: React, Vite, Tailwind CSS

    Backend: Node.js, Express

    Database: MongoDB

How to Run Locally

    Clone the repository.

    Backend Setup:

    cd backend
    npm install
    # Create a .env file with your MONGO_URI
    npm run dev

    Frontend Setup:

    cd client
    npm install
    # Create a .env file with VITE_API_URL=http://localhost:3000/api/passwords
    npm run dev


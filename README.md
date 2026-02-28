# BlogBase 📝

A modern, responsive, and full-stack blogging platform built with the MERN stack (MongoDB, Express.js, React, Node.js). It allows users to register, create, read, update, and delete their own blog posts, while providing a seamless user experience with modern UI/UX design.

## 🚀 Features

- **User Authentication**: Secure Login and Registration using JWT and HTTP-only cookies.
- **Protected Routes**: Only authenticated users can access the editor to create or modify blogs.
- **CRUD Profiles**: Create, Read, Update, and Delete blogs.
- **Author Guard**: Users can only edit or delete their _own_ blog posts.
- **Responsive UI**: Fully responsive design tailored for mobile, tablet, and desktop views using Tailwind CSS v4.
- **Beautiful Components**: Custom animated Loaders, "Nothing Found" empty states, and dynamic routing components.
- **Search & Filtering**: Search blogs seamlessly by keywords or categories from the Hero section.

## 🛠️ Tech Stack

### Frontend

- **React.js** (v19)
- **Vite** (Build Tool)
- **Tailwind CSS** (v4 - Styling)
- **React Router Dom** (SPA Routing)
- **Axios** (API requests)
- **Lucide-React** (Icons)

### Backend

- **Node.js & Express.js** (v5.x)
- **MongoDB & Mongoose** (Database & ODM)
- **JWT** (JSON Web Tokens for Auth)
- **bcrypt** (Password Hashing)
- **cookie-parser** (Handling Auth Cookies)
- **CORS** (Cross-Origin Resource Sharing Management)

## 📁 Project Structure

```text
BlogWebsite/
├── Backend/               # Express server and API
│   ├── src/
│   │   ├── app.js         # Entry point, Express configuration, CORS
│   │   ├── controller/    # Route controllers (blog, user logic)
│   │   ├── DB/            # MongoDB connection
│   │   ├── middleware/    # Auth middlewares
│   │   ├── models/        # Mongoose schemas (User, Blog)
│   │   └── routers/       # Express routers
│   ├── server.js          # Server bootstrap
│   └── package.json
└── frontend/              # React/Vite web application
    ├── public/            # Static assets and Netlify _redirects
    ├── src/
    │   ├── assets/
    │   ├── components/    # Reusable UI (Navbar, Hero, Card, Loader, etc.)
    │   ├── pages/         # Page components (Home, Blog, Editor, Login)
    │   ├── App.jsx        # Routing configuration
    │   └── main.jsx       # React entry point
    ├── vite.config.js
    └── package.json
```

## ⚙️ Installation & Setup

### Prerequisites

- Node.js (v18+)
- MongoDB (Local or Atlas URI)

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd BlogWebsite
```

### 2. Setup Backend

```bash
cd Backend
npm install
```

Create a `.env` file in the `Backend` directory:

```env
PORT=3000
MONGODB_URI=your_mongodb_cluster_url
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:5173  # Modify if your frontend is hosted elsewhere
```

Start the backend server:

```bash
npx nodemon server.js
```

### 3. Setup Frontend

Open a new terminal and run:

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory:

```env
VITE_SERVER_DOMAIN=http://localhost:3000
```

Start the development server:

```bash
npm run dev
```

## 🌐 Deployment Details

- **Backend**: Can be hosted on Render, Railway, or Heroku. Make sure to configure CORS allowed origins for your live frontend URL.
- **Frontend**: Can be deployed on Netlify or Vercel.
  - _Note for Netlify_: A `_redirects` file (`/* /index.html 200`) is located in the `/public` folder to ensure React Router handles SPA routing perfectly without throwing 404 errors.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

# 📝 License

This project is open-source and available under the ISC License.

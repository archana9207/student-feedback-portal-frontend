# Student Feedback Portal - Frontend

A modern and responsive frontend application for the **Student Feedback Portal** built using **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **shadcn/ui**.

The application provides an intuitive interface for students to submit, manage, and track feedback efficiently with secure JWT-based authentication.

---

# Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router DOM
- Axios
- TanStack React Query
- React Hook Form
- Zod
- Sonner
- Lucide React

---

# Features

- JWT-based user authentication
- Protected routes and authentication context
- User registration and login
- Feedback dashboard with statistics cards
- Create, view, edit, and delete feedback
- Rating system (1–5 stars)
- Category and status management
- Responsive UI for mobile, tablet, and desktop
- Toast notifications and loading states
- Form validation using Zod
- Reusable UI components with shadcn/ui
- Environment-based API configuration

---

# Project Structure

```plaintext
frontend/
│
├── public/
│
├── src/
│   ├── api/
│   │   ├── client.ts
│   │   ├── auth.ts
│   │   └── feedback.ts
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── forms/
│   │   └── Navbar.tsx
│   │
│   ├── hooks/
│   │   └── useAuth.ts
│   │
│   ├── lib/
│   │   └── utils.ts
│   │
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Dashboard.tsx
│   │   ├── CreateFeedback.tsx
│   │   ├── EditFeedback.tsx
│   │   └── Profile.tsx
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── utils/
│   │   └── token.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── .env
├── .gitignore
├── components.json
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

# Installation

## 1. Clone Repository

```bash
git clone https://github.com/archana9207/student-feedback-portal-frontend.git
cd frontend
```

---

## 2. Install Dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:8000/api
```

> Ensure the backend server is running on `http://localhost:8000`.

---

# Run Development Server

```bash
npm run dev
```

Frontend application:

```plaintext
http://localhost:5173
```

---

# Production Build

```bash
npm run build
```

The production-ready files will be generated inside the `dist/` folder.

---

# Backend Integration

1. Start the backend server.
2. Configure `VITE_API_URL` properly.
3. Run the frontend development server.
4. Access the application at:

```plaintext
http://localhost:5173
```

---

# Main Functionalities

## Authentication

- Register user
- Login user
- JWT token management
- Protected routes

---

## Feedback Management

- Create feedback
- View feedback
- Edit feedback
- Delete feedback
- Track feedback status

---

# Key Dependencies

| Package | Purpose |
|---|---|
| react-router-dom | Routing |
| axios | API communication |
| @tanstack/react-query | Data fetching and caching |
| react-hook-form | Form handling |
| zod | Validation |
| sonner | Toast notifications |
| lucide-react | Icons |
| tailwindcss | Styling |
| shadcn/ui | UI components |

---

# Available Scripts

| Command | Description |
|---|---|
| npm run dev | Start development server |
| npm run build | Create production build |
| npm run preview | Preview production build |
| npm run lint | Run ESLint |

---

# Browser Support

- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Safari

---

# Related Repository

Backend Repository:

https://github.com/archana9207/student-feedback-portal-backend

---

# Author

**Archana K**
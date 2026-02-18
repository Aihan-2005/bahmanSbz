# 🧩 Admin Dashboard Panel (Next.js)

A modern **Admin Dashboard Panel** built with **Next.js App Router**, **Chakra UI**, **Tailwind CSS**, and **TypeScript**, featuring authentication, product management, games listing, and a fully custom advanced Select component.

This project is implemented as a technical task showcasing **frontend architecture**, **state management**, **advanced UI components**, and **real-world problem solving**.

---

## 🚀 Features

### ✅ Authentication
- Public (Demo) Login System
- Persistent authentication using Zustand + LocalStorage
- Route protection using Next.js Middleware
- Smart redirects (login ↔ dashboard)

### ✅ Dashboard
- Responsive layout (Sidebar + Header)
- Users management (DummyJSON API)
- Products management with filtering
- Clean and scalable folder structure

### ✅ Products & Games
- Products page using DummyJSON API
- Advanced filtering and category handling
- Games listing and single game page using RAWG API
- Dynamic routes with App Router (`/games/[slug]`)
- Fixed runtime and hydration issues

### ✅ Advanced Select Component
A fully custom **headless** Select Dropdown component with:
- Tailwind CSS styling
- Search inside options
- Multi-select support
- Grouped options
- Select all / Clear all
- Selected items counter
- Virtualized rendering for large datasets
- Hydration-safe implementation

---

## 🛠 Tech Stack

- **Next.js 14+ (App Router)**
- **TypeScript**
- **Chakra UI**
- **Tailwind CSS**
- **Zustand** (State Management)
- **React Query**
- **RAWG API**
- **DummyJSON API**

---

## 📁 Project Structure

src/

├── app/

│ ├── login/

│ ├── (dashboard)/

│ │ ├── dashboard/

│ │ ├── users/

│ │ ├── products/

│ │ ├── games/

│ │ └── layout.tsx

│ └── middleware.ts

│

├── components/

│ ├── dashboard/

│ ├── ui/

│ │ └── AdvancedSelect/

│

├── services/

│ ├── auth.service.ts

│ ├── products.service.ts

│ └── games.service.ts

│

├── store/

│ └── auth.store.ts

│

└── styles/



---

## 🔐 Authentication Logic

- The project uses a **Demo Authentication** approach for better UX.
- Any username/password combination is accepted.
- Auth state is persisted using Zustand.
- Access to `/dashboard/*` routes is protected via **Next.js middleware**.

---

## 🧠 Advanced Select Component

The custom Select component was built without using any UI libraries and supports:

- Headless logic (no dependency on Chakra or MUI)
- Tailwind-based styling
- Keyboard-safe structure
- Virtualized rendering for performance
- Flexible API for reuse across the app

This component was implemented as part of an advanced UI challenge.

---

## 🌐 APIs Used

### DummyJSON
- Users data
- Products data  
Documentation: https://dummyjson.com

### RAWG Video Games Database
- Games listing
- Single game details  
Documentation: https://api.rawg.io/docs/

> Note: RAWG API requires an API key.

---

## ⚙️ Environment Variables

Create a `.env.local` file and add:

---

## ▶️ Getting Started

### 1. Install dependencies
```bash
npm install

2. Run development server

npm run dev

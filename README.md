# Product Admin Panel

A single-page application for managing products, built with React. The interface is in Persian (RTL).

## Features

- Register, login and logout with JWT
- Protected routes and a 404 page
- Add, edit and delete products in modals
- Bulk delete
- Search and pagination, saved in the URL
- CSV export
- Dark mode
- Responsive layout
- Toast notifications and animations

## Tech Stack

React · Vite · React Router · Axios · CSS Modules · Vazirmatn

## Prerequisites

Node.js 20.19+ or 22.12+

## Getting Started

Backend:

```bash
npm install
npm start
```

Frontend (in a second terminal):

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

The API runs at `http://localhost:3000` by default, with docs at `/api-docs`. If it uses a different address, create `admin-panel/.env`:

```env
VITE_API_URL=http://localhost:3001
```

# Book Website (React + Django REST)

A full-stack book tracker featuring a modern dark UI with a books-themed background. The frontend is built with React + Vite, and the backend uses Django REST Framework. Supports full CRUD: create, list, edit (title), and delete books.

---

## Features

- Modern dark, glassmorphism-inspired UI with animated accents
- Background image overlay for immersive aesthetic
- Books CRUD via Django REST Framework
  - Create book (title, release_year)
  - List books
  - Edit book title inline
  - Delete book with confirmation
- CORS enabled for local development
- Basic test coverage for API behaviors

---

## Tech Stack

- Frontend: React + Vite
- Backend: Django 6 + Django REST Framework + django-cors-headers
- Database: SQLite (dev)

---

## Project Structure

```
book-website/
├─ client/
│  └─ Book Website/
│     ├─ public/
│     │  └─ books-bg.jpg                 # Background image (place your real image here)
│     ├─ src/
│     │  ├─ App.jsx                      # React app (CRUD UI + styling hooks)
│     │  ��─ App.css                      # Dark theme + background + components
│     │  ├─ main.jsx, index.css
│     │  └─ assets/
│     ├─ index.html
│     └─ package.json
└─ server/
   ├─ requirements.txt                    # Python dependencies for backend
   └─ mybooks/
      ├─ manage.py
      ├─ mybooks/
      │  ├─ settings.py
      │  ├─ urls.py
      │  └─ ...
      └─ api/
         ├─ models.py                     # Book model
         ├─ serializers.py                # BookSerializer
         ├─ views.py                      # get/create/update/delete endpoints
         ├─ urls.py                       # API routes
         └─ tests.py                      # DRF tests
```

---

## Prerequisites

- Node.js 18+ and npm
- Python 3.11+ (or 3.10+) and pip
- Git

---

## Setup & Run

### 1) Backend (Django)

```bash
cd server/mybooks
python -m venv .venv
.venv\Scripts\activate
pip install -r ..\requirements.txt
python manage.py migrate
python manage.py runserver
```

The server runs at http://127.0.0.1:8000/ by default.

API Endpoints:
- GET    /api/books/
- POST   /api/books/create/
- PATCH  /api/books/{id}/update/
- DELETE /api/books/{id}/delete/

### 2) Frontend (React + Vite)

```bash
cd "client/Book Website"
npm install
npm run dev
```

Open the printed local URL (typically http://127.0.0.1:5173/).

---

## Running Tests (Backend)

```bash
cd server/mybooks
python manage.py test -v 2
```

---

## Configuration Notes

- CORS and CSRF are configured for local Vite dev in `server/mybooks/mybooks/settings.py`.
- The frontend calls the backend at `http://127.0.0.1:8000`. For production/deployment, externalize this base URL into an environment variable and adjust fetch calls accordingly.
- SQLite DB files are ignored by Git; migrations are included in the repo.

---

## GitHub: Initialize & Push

This repository can be initialized locally. To push to GitHub:

```bash
git init
git add .
git commit -m "chore: initialize repo with README, gitignore, and backend requirements"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

If you already added files to a remote repo, ensure the branch is named `main` (or change accordingly).

---

## License

MIT (or your preferred license).

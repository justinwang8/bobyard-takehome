# Bobyard Challenge

A commenting system with Django backend and React frontend.

## How to Run

### Backend (Terminal 1)
```bash
cd bobyard_backend
source venv/bin/activate
pip install django djangorestframework django-cors-headers
python manage.py migrate
python manage.py runserver
```

### Frontend (Terminal 2)
```bash
cd bobyard_frontend
npm install
npm run dev
```

Open your browser to the frontend URL (usually `http://localhost:5173/`)
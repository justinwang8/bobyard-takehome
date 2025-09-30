# Bobyard Backend

## How to Run

### 1. Navigate to the backend directory
```bash
cd bobyard_backend
```

### 2. Activate the virtual environment
```bash
source venv/bin/activate
```

### 3. Install dependencies
```bash
pip install django djangorestframework django-cors-headers
```

### 4. Run database migrations
```bash
python manage.py migrate
```

### 5. Start the server
```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000/`
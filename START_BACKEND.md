# 🚀 Quick Start: Backend Server

## Network Error Resolution

If you're seeing a **"Network error. Please check if the backend server is running and accessible"** message, follow these steps:

## Step 1: Navigate to Backend Directory

```bash
cd backend
```

## Step 2: Activate Virtual Environment

**Windows:**
```bash
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

If you don't have a virtual environment, create one:
```bash
python -m venv venv
# Then activate it using the commands above
```

## Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

## Step 4: Start the Backend Server

**Option 1: Using the startup script (Windows)**
```bash
start_backend.bat
```

**Option 2: Using the startup script (macOS/Linux)**
```bash
chmod +x start_backend.sh
./start_backend.sh
```

**Option 3: Direct command**
```bash
python run.py
```

**Option 4: Using uvicorn directly**
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Step 5: Verify Backend is Running

Once started, you should see:
```
🚀 TalentFlow API server started
INFO:     Uvicorn running on http://0.0.0.0:8000
```

You can verify by visiting:
- API Health: http://localhost:8000/health
- API Docs: http://localhost:8000/docs

## Step 6: Check Frontend Connection Status

Look at the top-right of the navbar in the frontend. You should see:
- ✅ **Green "Connected"** indicator when backend is running
- ❌ **Red "Disconnected"** indicator when backend is not running

## Troubleshooting

### Port 8000 Already in Use
If port 8000 is already in use, you can:
1. Stop the process using port 8000
2. Or change the port in `backend/app/core/config.py` (update `PORT = 8000`)

### MongoDB Connection Issues
Make sure your `.env` file has the correct `MONGODB_URL` configured.

### Missing Dependencies
Run `pip install -r requirements.txt` again to ensure all packages are installed.

## Environment Variables

Make sure you have a `.env` file in the `backend` directory with:
- `MONGODB_URL` - Your MongoDB connection string
- `GEMINI_API_KEY` - Your Google Gemini API key
- `JWT_SECRET` - A secret key for JWT tokens
- Other optional settings (see `SETUP.md` for full list)





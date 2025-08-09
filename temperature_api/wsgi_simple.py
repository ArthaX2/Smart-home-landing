"""
Simple WSGI configuration for PythonAnywhere deployment
"""
import sys
import os

# Add the project directory to the Python path
project_dir = '/home/Arth4/temperature_api'
if project_dir not in sys.path:
    sys.path.insert(0, project_dir)

# Try to activate virtual environment
try:
    activate_this = '/home/Arth4/temperature_api/venv/bin/activate_this.py'
    if os.path.exists(activate_this):
        with open(activate_this) as file_:
            exec(file_.read(), dict(__file__=activate_this))
except Exception as e:
    print(f"Warning: Could not activate virtual environment: {e}")

# Import the FastAPI app
try:
    from main import app
    application = app
except Exception as e:
    print(f"Error importing main app: {e}")
    # Create a simple error app
    from fastapi import FastAPI
    app = FastAPI()
    
    @app.get("/")
    async def error():
        return {"error": f"Failed to import main app: {str(e)}", "status": "error"}
    
    application = app


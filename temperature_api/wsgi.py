import sys
import os

# Add the project directory to the Python path
project_dir = '/home/Arth4/temperature_api'
sys.path.insert(0, project_dir)

# Activate virtual environment
activate_this = '/home/Arth4/temperature_api/venv/bin/activate_this.py'
if os.path.exists(activate_this):
    with open(activate_this) as file_:
        exec(file_.read(), dict(__file__=activate_this))

# Import the FastAPI app
try:
    from main import app
    application = app
except ImportError as e:
    # If import fails, create a simple error response
    from fastapi import FastAPI
    app = FastAPI()
    
    @app.get("/")
    async def error():
        return {"error": f"Failed to import main app: {str(e)}"}
    
    application = app

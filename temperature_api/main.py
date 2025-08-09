from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
import random
import sqlite3
import os
from typing import List, Optional

app = FastAPI(
    title="Smart Home Temperature API",
    description="API for managing temperature readings in a smart home system",
    version="1.0.0"
)

# Enable CORS for PythonAnywhere deployment
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://yourusername.pythonanywhere.com",  # Replace with your actual domain
        "https://*.pythonanywhere.com",
        "*"  # For development - remove in production
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database setup - use absolute path for PythonAnywhere
DATABASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'temperature.db')

# Pydantic models
class TemperatureReading(BaseModel):
    sensor_id: str
    value: float
    unit: str = "celsius"
    timestamp: str

class TemperatureResponse(BaseModel):
    temperature: float
    unit: str
    timestamp: str

class SensorReading(BaseModel):
    sensor_id: str
    value: float
    unit: str
    timestamp: str

def init_db():
    """Initialize the database"""
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS sensors (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            sensor_id TEXT UNIQUE NOT NULL,
            value REAL NOT NULL,
            unit TEXT NOT NULL DEFAULT 'celsius',
            timestamp TEXT NOT NULL
        )
    ''')
    conn.commit()
    conn.close()

def get_db_connection():
    """Get database connection"""
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

# Initialize database on startup
init_db()

@app.get("/")
async def root():
    """Root endpoint with API information"""
    return {
        "message": "Smart Home Temperature API",
        "version": "1.0.0",
        "endpoints": {
            "GET /temperature": "Get current temperature",
            "GET /sensors": "Get all sensor readings",
            "POST /sensors": "Add new sensor reading",
            "DELETE /sensors/{sensor_id}": "Delete sensor reading",
            "GET /health": "Health check"
        }
    }

@app.get("/temperature", response_model=TemperatureResponse)
async def get_current_temperature():
    """Get current temperature (simulated)"""
    # Simulate a realistic temperature reading
    current_temp = round(random.uniform(18, 28), 1)
    timestamp = datetime.now().isoformat()
    
    return {
        "temperature": current_temp,
        "unit": "celsius",
        "timestamp": timestamp
    }

@app.get("/sensors", response_model=List[SensorReading])
async def get_sensor_readings():
    """Get all sensor readings from database"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM sensors ORDER BY timestamp DESC LIMIT 50')
    rows = cursor.fetchall()
    conn.close()
    
    sensors = []
    for row in rows:
        sensors.append({
            "sensor_id": row['sensor_id'],
            "value": row['value'],
            "unit": row['unit'],
            "timestamp": row['timestamp']
        })
    
    return sensors

@app.post("/sensors", response_model=SensorReading)
async def add_sensor_reading(reading: TemperatureReading):
    """Add new sensor reading"""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        cursor.execute(
            'INSERT INTO sensors (sensor_id, value, unit, timestamp) VALUES (?, ?, ?, ?)',
            (reading.sensor_id, reading.value, reading.unit, reading.timestamp)
        )
        conn.commit()
        conn.close()
        
        return {
            "sensor_id": reading.sensor_id,
            "value": reading.value,
            "unit": reading.unit,
            "timestamp": reading.timestamp
        }
    except sqlite3.IntegrityError:
        conn.close()
        raise HTTPException(status_code=400, detail="Sensor ID already exists")

@app.delete("/sensors/{sensor_id}")
async def delete_sensor_reading(sensor_id: str):
    """Delete sensor reading by sensor_id"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM sensors WHERE sensor_id = ?', (sensor_id,))
    conn.commit()
    conn.close()
    
    if cursor.rowcount > 0:
        return {"message": f"Sensor reading {sensor_id} deleted successfully"}
    else:
        raise HTTPException(status_code=404, detail="Sensor reading not found")

@app.get("/sensors/{sensor_id}", response_model=SensorReading)
async def get_sensor_reading(sensor_id: str):
    """Get specific sensor reading by sensor_id"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM sensors WHERE sensor_id = ?', (sensor_id,))
    row = cursor.fetchone()
    conn.close()
    
    if row:
        return {
            "sensor_id": row['sensor_id'],
            "value": row['value'],
            "unit": row['unit'],
            "timestamp": row['timestamp']
        }
    else:
        raise HTTPException(status_code=404, detail="Sensor reading not found")

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "service": "Smart Home Temperature API",
        "version": "1.0.0"
    }

@app.get("/stats")
async def get_stats():
    """Get API statistics"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT COUNT(*) as count, AVG(value) as avg_temp FROM sensors')
    row = cursor.fetchone()
    conn.close()
    
    return {
        "total_readings": row['count'] if row['count'] else 0,
        "average_temperature": round(row['avg_temp'], 2) if row['avg_temp'] else 0,
        "timestamp": datetime.now().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000) 
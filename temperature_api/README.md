# Smart Home Temperature API

A FastAPI-based backend service for managing temperature readings in a smart home system.

## Features

- **Real-time Temperature Monitoring**: Get current temperature readings
- **Sensor Management**: Add, view, and delete temperature sensor readings
- **Database Storage**: SQLite database for persistent data storage
- **RESTful API**: Clean, RESTful endpoints for easy integration
- **CORS Support**: Cross-origin resource sharing enabled for frontend integration
- **Health Monitoring**: Health check endpoints for system monitoring

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API information and available endpoints |
| GET | `/temperature` | Get current temperature (simulated) |
| GET | `/sensors` | Get all sensor readings |
| POST | `/sensors` | Add new sensor reading |
| GET | `/sensors/{sensor_id}` | Get specific sensor reading |
| DELETE | `/sensors/{sensor_id}` | Delete sensor reading |
| GET | `/health` | Health check |
| GET | `/stats` | API statistics |

## Setup Instructions

### Prerequisites

- Python 3.8 or higher
- pip (Python package installer)

### Installation

1. **Navigate to the API directory:**
   ```bash
   cd temperature_api
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   
   **On Windows:**
   ```bash
   venv\Scripts\activate
   ```
   
   **On macOS/Linux:**
   ```bash
   source venv/bin/activate
   ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

### Running the API

1. **Start the server:**
   ```bash
   python main.py
   ```
   
   Or using uvicorn directly:
   ```bash
   uvicorn main:app --host 0.0.0.0 --port 8000 --reload
   ```

2. **The API will be available at:**
   - **API Base URL**: `http://localhost:8000`
   - **Interactive Documentation**: `http://localhost:8000/docs`
   - **Alternative Documentation**: `http://localhost:8000/redoc`

### Database

The API uses SQLite for data storage. The database file (`temperature.db`) will be created automatically when you first run the application.

## API Usage Examples

### Get Current Temperature
```bash
curl http://localhost:8000/temperature
```

**Response:**
```json
{
  "temperature": 24.5,
  "unit": "celsius",
  "timestamp": "2024-01-15T10:30:00.123456"
}
```

### Get All Sensor Readings
```bash
curl http://localhost:8000/sensors
```

**Response:**
```json
[
  {
    "sensor_id": "temp_1705312200123",
    "value": 24.5,
    "unit": "celsius",
    "timestamp": "2024-01-15T10:30:00.123456"
  }
]
```

### Add New Sensor Reading
```bash
curl -X POST http://localhost:8000/sensors \
  -H "Content-Type: application/json" \
  -d '{
    "sensor_id": "temp_1705312200123",
    "value": 24.5,
    "unit": "celsius",
    "timestamp": "2024-01-15T10:30:00.123456"
  }'
```

### Delete Sensor Reading
```bash
curl -X DELETE http://localhost:8000/sensors/temp_1705312200123
```

## Frontend Integration

The React frontend is configured to connect to this API at `http://localhost:8000`. Make sure:

1. The API is running on port 8000
2. CORS is properly configured (already done in the code)
3. The React app is running on a different port (typically 3000)

## Development

### Project Structure
```
temperature_api/
├── main.py              # FastAPI application
├── requirements.txt     # Python dependencies
├── README.md           # This file
└── temperature.db      # SQLite database (created automatically)
```

### Adding New Features

1. **New Endpoints**: Add new route handlers in `main.py`
2. **Database Changes**: Modify the `init_db()` function
3. **Data Models**: Update Pydantic models as needed

### Testing

You can test the API using:
- The interactive documentation at `/docs`
- curl commands
- Postman or similar API testing tools

## Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Change the port in `main.py` or kill the process using the port
   - Update the React app's API_BASE_URL accordingly

2. **Database Errors**
   - Delete `temperature.db` and restart the server
   - Check file permissions

3. **CORS Issues**
   - Ensure the frontend URL is in the allowed origins
   - Check browser console for CORS errors

### Logs

The API runs in debug mode by default, so you'll see detailed logs in the terminal.

## Production Deployment

For production deployment:

1. **Security**: Configure CORS properly with specific origins
2. **Database**: Consider using PostgreSQL or MySQL for better performance
3. **Environment Variables**: Use environment variables for configuration
4. **Process Management**: Use Gunicorn or similar for process management
5. **Reverse Proxy**: Use Nginx as a reverse proxy

## License

This project is part of the Smart Home application. 
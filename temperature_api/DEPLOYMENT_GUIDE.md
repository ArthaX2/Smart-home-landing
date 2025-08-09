# 🚀 PythonAnywhere Deployment Guide

## 📋 Prerequisites

1. **PythonAnywhere Account**
   - Sign up at [pythonanywhere.com](https://www.pythonanywhere.com)
   - Choose a free account (or paid for more features)

2. **Project Files Ready**
   - `main.py` - FastAPI application
   - `requirements.txt` - Dependencies
   - `wsgi.py` - WSGI configuration
   - `temperature.db` - Database (will be created automatically)

## 🎯 Step-by-Step Deployment

### Step 1: Upload Your Project

1. **Login to PythonAnywhere**
   - Go to [www.pythonanywhere.com](https://www.pythonanywhere.com)
   - Login with your account

2. **Open Bash Console**
   - Click on "Consoles" in the top menu
   - Click "New console" → "Bash"

3. **Clone or Upload Your Project**
   ```bash
   # Option 1: If using Git
   git clone https://github.com/yourusername/your-repo.git
   cd your-repo
   
   # Option 2: Upload files manually
   # Use the Files tab to upload your project files
   ```

### Step 2: Set Up Virtual Environment

1. **Create Virtual Environment**
   ```bash
   # Navigate to your project directory
   cd your-project-directory
   
   # Create virtual environment
   python3 -m venv venv
   
   # Activate virtual environment
   source venv/bin/activate
   ```

2. **Install Dependencies**
   ```bash
   # Install requirements
   pip install -r requirements.txt
   ```

### Step 3: Configure Web App

1. **Go to Web Tab**
   - Click "Web" in the top menu
   - Click "Add a new web app"

2. **Choose Configuration**
   - Choose your domain (e.g., `yourusername.pythonanywhere.com`)
   - Select "Manual configuration"
   - Choose Python version (3.9 or higher)

3. **Configure WSGI File**
   - Click on the WSGI configuration file link
   - Replace the content with:

```python
import sys
import os

# Add your project directory to the Python path
project_dir = '/home/yourusername/your-project-directory'
sys.path.insert(0, project_dir)

# Activate virtual environment
activate_this = '/home/yourusername/your-project-directory/venv/bin/activate_this.py'
with open(activate_this) as file_:
    exec(file_.read(), dict(__file__=activate_this))

from main import app

# For PythonAnywhere WSGI
application = app
```

4. **Update Paths**
   - Replace `yourusername` with your actual PythonAnywhere username
   - Replace `your-project-directory` with your actual project directory name

### Step 4: Configure Static Files (Optional)

1. **In Web Tab**
   - Scroll down to "Static files"
   - Add static file mappings if needed

### Step 5: Set Environment Variables

1. **In Web Tab**
   - Scroll down to "Environment variables"
   - Add any environment variables if needed

### Step 6: Reload Web App

1. **Click "Reload"**
   - Go back to the Web tab
   - Click the "Reload" button for your web app

## 🔧 Testing Your Deployment

### Test Endpoints

1. **Root Endpoint**
   ```
   https://yourusername.pythonanywhere.com/
   ```

2. **Temperature Endpoint**
   ```
   https://yourusername.pythonanywhere.com/temperature
   ```

3. **Sensors Endpoint**
   ```
   https://yourusername.pythonanywhere.com/sensors
   ```

4. **Health Check**
   ```
   https://yourusername.pythonanywhere.com/health
   ```

5. **API Documentation**
   ```
   https://yourusername.pythonanywhere.com/docs
   ```

## 🔄 Update Your React App

### Update API Base URL

In your React app, update the API base URL:

```javascript
// In your React components, change:
const API_BASE_URL = 'http://localhost:8000';

// To:
const API_BASE_URL = 'https://yourusername.pythonanywhere.com';
```

## 🐛 Troubleshooting

### Common Issues

1. **Import Errors**
   - Make sure all dependencies are installed in the virtual environment
   - Check the WSGI file paths are correct

2. **Database Issues**
   - Ensure the database file has write permissions
   - Check the database path in `main.py`

3. **CORS Issues**
   - Update the `allow_origins` list in `main.py` with your React app URL

4. **500 Internal Server Error**
   - Check the error logs in the Web tab
   - Verify the WSGI configuration

### Error Logs

1. **View Error Logs**
   - Go to Web tab
   - Click on "Error log" link
   - Check for any error messages

2. **View Server Logs**
   - Go to Web tab
   - Click on "Server log" link
   - Check for any server issues

## 📊 Monitoring

### Check Application Status

1. **Health Check**
   - Visit `https://yourusername.pythonanywhere.com/health`
   - Should return status: "healthy"

2. **API Stats**
   - Visit `https://yourusername.pythonanywhere.com/stats`
   - Shows total readings and average temperature

## 🔒 Security Considerations

1. **CORS Configuration**
   - Update `allow_origins` to only include your React app domain
   - Remove `"*"` in production

2. **Environment Variables**
   - Store sensitive data in environment variables
   - Don't commit secrets to version control

3. **Database Security**
   - Consider using environment variables for database paths
   - Implement proper authentication if needed

## 🎉 Success!

Your FastAPI temperature API is now deployed and accessible at:
```
https://yourusername.pythonanywhere.com
```

### Next Steps

1. **Test all endpoints** using the URLs above
2. **Update your React app** to use the new API URL
3. **Monitor the application** for any issues
4. **Set up automatic backups** if needed

## 📞 Support

If you encounter issues:

1. **Check PythonAnywhere Documentation**
   - [PythonAnywhere Help](https://help.pythonanywhere.com/)

2. **Review Error Logs**
   - Use the error logs in the Web tab

3. **Community Support**
   - PythonAnywhere Community Forum
   - Stack Overflow with `pythonanywhere` tag


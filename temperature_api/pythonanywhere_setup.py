import os
import sys
import subprocess
import sqlite3
from pathlib import Path

def print_step(step, description):
    """Print a formatted step"""
    print(f"\n{'='*50}")
    print(f"STEP {step}: {description}")
    print(f"{'='*50}")

def check_python_version():
    """Check if Python version is compatible"""
    print_step(1, "Checking Python Version")
    
    version = sys.version_info
    print(f"Python version: {version.major}.{version.minor}.{version.micro}")
    
    if version.major < 3 or (version.major == 3 and version.minor < 8):
        print("❌ Python 3.8+ is required")
        return False
    
    print("✅ Python version is compatible")
    return True

def create_virtual_environment():
    """Create virtual environment"""
    print_step(2, "Creating Virtual Environment")
    
    if os.path.exists("venv"):
        print("✅ Virtual environment already exists")
        return True
    
    try:
        subprocess.run([sys.executable, "-m", "venv", "venv"], check=True)
        print("✅ Virtual environment created successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Failed to create virtual environment: {e}")
        return False

def install_dependencies():
    """Install required dependencies"""
    print_step(3, "Installing Dependencies")
    
    # Determine the pip path
    if os.name == 'nt':  # Windows
        pip_path = "venv/Scripts/pip"
    else:  # Unix/Linux
        pip_path = "venv/bin/pip"
    
    if not os.path.exists(pip_path):
        print(f"❌ Pip not found at {pip_path}")
        return False
    
    try:
        # Upgrade pip first
        subprocess.run([pip_path, "install", "--upgrade", "pip"], check=True)
        print("✅ Pip upgraded")
        
        # Install requirements
        subprocess.run([pip_path, "install", "-r", "requirements.txt"], check=True)
        print("✅ Dependencies installed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Failed to install dependencies: {e}")
        return False

def setup_database():
    """Initialize the database"""
    print_step(4, "Setting Up Database")
    
    try:
        import sqlite3
        from main import init_db
        
        # Initialize database
        init_db()
        print("✅ Database initialized successfully")
        
        # Test database connection
        conn = sqlite3.connect('temperature.db')
        cursor = conn.cursor()
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='sensors'")
        if cursor.fetchone():
            print("✅ Database table 'sensors' exists")
        else:
            print("❌ Database table 'sensors' not found")
            return False
        
        conn.close()
        return True
        
    except Exception as e:
        print(f"❌ Failed to setup database: {e}")
        return False

def create_wsgi_file():
    """Create WSGI file for PythonAnywhere"""
    print_step(5, "Creating WSGI File")
    
    wsgi_content = '''"""
WSGI configuration for PythonAnywhere deployment
"""
import sys
import os

# Add the project directory to the Python path
project_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, project_dir)

# Activate virtual environment
activate_this = os.path.join(project_dir, 'venv', 'bin', 'activate_this.py')
if os.path.exists(activate_this):
    with open(activate_this) as file_:
        exec(file_.read(), dict(__file__=activate_this))

from main import app

# For PythonAnywhere WSGI
application = app
'''
    
    try:
        with open('wsgi.py', 'w') as f:
            f.write(wsgi_content)
        print("✅ WSGI file created successfully")
        return True
    except Exception as e:
        print(f"❌ Failed to create WSGI file: {e}")
        return False

def test_application():
    """Test the application"""
    print_step(6, "Testing Application")
    
    try:
        # Test import
        from main import app
        print("✅ Application imports successfully")
        
        # Test database connection
        from main import get_db_connection
        conn = get_db_connection()
        conn.close()
        print("✅ Database connection works")
        
        print("✅ Application test passed")
        return True
        
    except Exception as e:
        print(f"❌ Application test failed: {e}")
        return False

def print_deployment_instructions():
    """Print deployment instructions"""
    print_step(7, "Deployment Instructions")
    
    instructions = """
🎯 NEXT STEPS FOR PYTHONANYWHERE DEPLOYMENT:

1. 📁 Upload Files to PythonAnywhere:
   - Go to https://www.pythonanywhere.com
   - Login to your account
   - Go to "Files" tab
   - Upload all project files to your home directory

2. 🐍 Set Up Virtual Environment:
   - Open "Consoles" → "New console" → "Bash"
   - Navigate to your project directory
   - Run: python3 -m venv venv
   - Run: source venv/bin/activate
   - Run: pip install -r requirements.txt

3. 🌐 Configure Web App:
   - Go to "Web" tab
   - Click "Add a new web app"
   - Choose "Manual configuration"
   - Select Python 3.9+
   - Click on WSGI configuration file
   - Replace content with the wsgi.py content

4. 🔄 Reload Web App:
   - Go back to "Web" tab
   - Click "Reload" button

5. 🧪 Test Your API:
   - Visit: https://yourusername.pythonanywhere.com/
   - Visit: https://yourusername.pythonanywhere.com/health
   - Visit: https://yourusername.pythonanywhere.com/docs

6. 🔗 Update React App:
   - Change API_BASE_URL to: https://yourusername.pythonanywhere.com

📞 Need Help?
- Check error logs in "Web" tab
- Review DEPLOYMENT_GUIDE.md for detailed instructions
- Visit PythonAnywhere help: https://help.pythonanywhere.com/
"""
    
    print(instructions)

def main():
    """Main setup function"""
    print("🚀 PythonAnywhere Temperature API Setup")
    print("This script will prepare your project for PythonAnywhere deployment")
    
    # Check if we're in the right directory
    if not os.path.exists('main.py'):
        print("❌ main.py not found. Please run this script from the project directory.")
        return False
    
    steps = [
        check_python_version,
        create_virtual_environment,
        install_dependencies,
        setup_database,
        create_wsgi_file,
        test_application
    ]
    
    for step in steps:
        if not step():
            print(f"\n❌ Setup failed at step {steps.index(step) + 1}")
            return False
    
    print_deployment_instructions()
    print("\n🎉 Setup completed successfully!")
    return True

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)


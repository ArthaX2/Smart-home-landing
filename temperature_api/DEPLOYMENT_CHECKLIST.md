# 🚀 PythonAnywhere Deployment Checklist

## ✅ Pre-Deployment Checklist

- [ ] PythonAnywhere account created
- [ ] Project files ready (main.py, requirements.txt, wsgi.py)
- [ ] Virtual environment tested locally
- [ ] Database working locally

## 📁 File Upload Checklist

- [ ] `main.py` - FastAPI application
- [ ] `requirements.txt` - Dependencies
- [ ] `wsgi.py` - WSGI configuration
- [ ] `DEPLOYMENT_GUIDE.md` - Documentation
- [ ] `pythonanywhere_setup.py` - Setup script

## 🐍 Environment Setup Checklist

- [ ] Bash console opened
- [ ] Project directory navigated
- [ ] Virtual environment created: `python3 -m venv venv`
- [ ] Virtual environment activated: `source venv/bin/activate`
- [ ] Dependencies installed: `pip install -r requirements.txt`

## 🌐 Web App Configuration Checklist

- [ ] Web tab opened
- [ ] New web app added
- [ ] Manual configuration selected
- [ ] Python 3.9+ selected
- [ ] WSGI file configured
- [ ] Paths updated in WSGI file
- [ ] Web app reloaded

## 🧪 Testing Checklist

- [ ] Root endpoint: `https://yourusername.pythonanywhere.com/`
- [ ] Health check: `https://yourusername.pythonanywhere.com/health`
- [ ] Temperature endpoint: `https://yourusername.pythonanywhere.com/temperature`
- [ ] Sensors endpoint: `https://yourusername.pythonanywhere.com/sensors`
- [ ] API docs: `https://yourusername.pythonanywhere.com/docs`

## 🔗 React App Update Checklist

- [ ] API_BASE_URL updated in React components
- [ ] CORS configuration updated in main.py
- [ ] React app tested with new API URL

## 📊 Monitoring Checklist

- [ ] Error logs checked
- [ ] Server logs checked
- [ ] Application status monitored
- [ ] Database working properly

## 🎯 Success Indicators

- [ ] API responds to all endpoints
- [ ] React app connects successfully
- [ ] Temperature data can be added/viewed/deleted
- [ ] No errors in logs
- [ ] Application accessible 24/7

## 🆘 Troubleshooting Quick Reference

### Common Issues:
1. **Import Errors** → Check virtual environment and dependencies
2. **Database Issues** → Check file permissions and paths
3. **CORS Issues** → Update allow_origins in main.py
4. **500 Errors** → Check error logs in Web tab

### Useful Commands:
```bash
# Check Python version
python3 --version

# Check installed packages
pip list

# Test application locally
python3 -c "from main import app; print('App loaded successfully')"

# Check database
sqlite3 temperature.db ".tables"
```

## 📞 Support Resources

- [PythonAnywhere Help](https://help.pythonanywhere.com/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [PythonAnywhere Community](https://www.pythonanywhere.com/community/)
- [Stack Overflow - pythonanywhere tag](https://stackoverflow.com/questions/tagged/pythonanywhere)


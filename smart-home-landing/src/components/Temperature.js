import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Temperature.css';

const Temperature = () => {
  const [currentTemp, setCurrentTemp] = useState(null);
  const [tempHistory, setTempHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newTemp, setNewTemp] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [animateElements, setAnimateElements] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedReading, setSelectedReading] = useState(null);

  // API base URL: use env var if provided, otherwise default to deployed API
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://artea.pythonanywhere.com';

  useEffect(() => {
    fetchCurrentTemperature();
    fetchTemperatureHistory();
    
    // Trigger animations after component mounts
    setTimeout(() => setAnimateElements(true), 100);
    
    // Set up real-time updates every 30 seconds
    const interval = setInterval(() => {
      fetchCurrentTemperature();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const fetchCurrentTemperature = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/temperature`);
      setCurrentTemp(response.data);
      setLastUpdate(new Date());
      setIsConnected(true);
      setError(null);
    } catch (err) {
      setError('Failed to fetch current temperature');
      setIsConnected(false);
      console.error('Error fetching current temperature:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchTemperatureHistory = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/sensors`);
      setTempHistory(response.data);
    } catch (err) {
      console.error('Error fetching temperature history:', err);
    }
  };

  const addTemperature = async (e) => {
    e.preventDefault();
    if (!newTemp) return;

    try {
      const tempValue = parseFloat(newTemp);
      if (tempValue < -50 || tempValue > 100) {
        setError('Temperature must be between -50 and 100°C');
        return;
      }

      await axios.post(`${API_BASE_URL}/sensors`, {
        sensor_id: `temp_${Date.now()}`,
        value: tempValue,
        unit: 'celsius',
        timestamp: new Date().toISOString()
      });
      
      setNewTemp('');
      fetchTemperatureHistory();
      setError(null);
    } catch (err) {
      setError('Failed to add temperature reading');
      console.error('Error adding temperature:', err);
    }
  };

  const deleteTemperature = async (sensorId) => {
    try {
      await axios.delete(`${API_BASE_URL}/sensors/${sensorId}`);
      fetchTemperatureHistory();
    } catch (err) {
      setError('Failed to delete temperature reading');
      console.error('Error deleting temperature:', err);
    }
  };

  const getTemperatureColor = (temp) => {
    if (temp < 10) return '#1a1a1a';
    if (temp < 20) return '#2d2d2d';
    if (temp < 30) return '#404040';
    return '#525252';
  };

  const getTemperatureStatus = (temp) => {
    if (temp < 10) return 'Cold';
    if (temp < 20) return 'Cool';
    if (temp < 30) return 'Warm';
    return 'Hot';
  };

  const getTemperatureIcon = (temp) => {
    if (temp < 10) return '❄️';
    if (temp < 20) return '🌤️';
    if (temp < 30) return '☀️';
    return '🔥';
  };

  const openReadingDetails = (reading) => {
    setSelectedReading(reading);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedReading(null);
  };

  return (
    <div className="temperature-page">
      {/* Hero Section */}
      <div className="temp-hero-section">
        <div className="temp-hero-content">
          <h1 className="temp-hero-title">
            Smart Home
            <span className="temp-hero-accent">Temperature</span>
          </h1>
          <p className="temp-hero-subtitle">
            Real-time monitoring and intelligent control for your home environment
          </p>
          <div className="temp-hero-stats">
            <div className="temp-stat">
              <span className="temp-stat-number">{tempHistory.length}</span>
              <span className="temp-stat-label">Total Readings</span>
            </div>
            <div className="temp-stat">
              <span className="temp-stat-number">{isConnected ? 'Online' : 'Offline'}</span>
              <span className="temp-stat-label">System Status</span>
            </div>
            <div className="temp-stat">
              <span className="temp-stat-number">30s</span>
              <span className="temp-stat-label">Update Interval</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Current Temperature Card */}
        <div className={`temp-current-card ${animateElements ? 'animate-in' : ''}`}>
          <div className="temp-card-header">
            <div className="temp-card-title">
              <h2>Current Temperature</h2>
              <div className="connection-badge">
                <div className={`connection-dot ${isConnected ? 'connected' : 'disconnected'}`}></div>
                <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
              </div>
            </div>
            <button 
              className="temp-refresh-btn" 
              onClick={fetchCurrentTemperature}
              disabled={loading}
            >
              <svg className="refresh-icon" viewBox="0 0 24 24">
                <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>
              </svg>
              Refresh
            </button>
          </div>
          
          {loading ? (
            <div className="temp-loading">
              <div className="temp-loading-spinner"></div>
              <p>Loading temperature data...</p>
            </div>
          ) : error ? (
            <div className="temp-error">
              <div className="temp-error-icon">⚠️</div>
              <h3>Connection Error</h3>
              <p>{error}</p>
              <button 
                className="temp-retry-btn" 
                onClick={fetchCurrentTemperature}
              >
                Try Again
              </button>
            </div>
          ) : currentTemp ? (
            <div className="temp-display">
              <div className="temp-main-display">
                <div className="temp-icon">{getTemperatureIcon(currentTemp.temperature)}</div>
                <div className="temp-value">{currentTemp.temperature}</div>
                <div className="temp-unit">°C</div>
              </div>
              <div className="temp-details">
                <div className="temp-status">
                  <span className="temp-status-label">Status:</span>
                  <span className="temp-status-badge">{getTemperatureStatus(currentTemp.temperature)}</span>
                </div>
                <div className="temp-time">
                  {new Date(currentTemp.timestamp).toLocaleString()}
                </div>
              </div>
            </div>
          ) : (
            <div className="temp-no-data">
              <div className="temp-no-data-icon">🌡️</div>
              <h3>No Data Available</h3>
              <p>Temperature sensor is not responding</p>
            </div>
          )}
        </div>

        {/* Add Temperature Section */}
        <div className="temp-add-section">
          <div className="temp-add-card">
            <div className="temp-add-header">
              <h3>Add New Reading</h3>
              <p>Manually add a temperature reading to your history</p>
            </div>
            
            <form onSubmit={addTemperature} className="temp-add-form">
              <div className="temp-input-group">
                <label htmlFor="temperature">Temperature (°C)</label>
                <input
                  id="temperature"
                  type="number"
                  step="0.1"
                  min="-50"
                  max="100"
                  value={newTemp}
                  onChange={(e) => setNewTemp(e.target.value)}
                  placeholder="Enter temperature (e.g., 25.5)"
                  className="temp-input"
                  required
                />
              </div>
              <button type="submit" className="temp-add-btn">
                <svg className="add-icon" viewBox="0 0 24 24">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
                Add Reading
              </button>
            </form>
          </div>
        </div>

        {/* Temperature History */}
        <div className="temp-history-section">
          <div className="temp-history-header">
            <h3>Temperature History</h3>
            <p>Recent readings from your smart sensors</p>
          </div>
          
          {tempHistory.length === 0 ? (
            <div className="temp-history-empty">
              <div className="temp-history-empty-icon">📊</div>
              <h3>No History Available</h3>
              <p>Add your first temperature reading to see history here</p>
            </div>
          ) : (
            <div className="temp-history-grid">
              {tempHistory.map((temp, index) => (
                <div 
                  key={index} 
                  className="temp-history-card"
                  onClick={() => openReadingDetails(temp)}
                >
                  <div className="temp-history-icon">{getTemperatureIcon(temp.value)}</div>
                  <div className="temp-history-content">
                    <div className="temp-history-value">{temp.value}°C</div>
                    <div className="temp-history-status">{getTemperatureStatus(temp.value)}</div>
                    <div className="temp-history-time">
                      {new Date(temp.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <div className="temp-history-actions">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteTemperature(temp.sensor_id);
                      }}
                      className="temp-delete-btn"
                      title="Delete reading"
                    >
                      <svg className="delete-icon" viewBox="0 0 24 24">
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* API Status */}
        <div className="temp-api-status">
          <div className="temp-api-card">
            <div className="temp-api-header">
              <h3>API Configuration</h3>
              <p>Connection and system information</p>
            </div>
            
            <div className="temp-api-info">
              <div className="temp-api-item">
                <div className="temp-api-label">API Endpoint</div>
                <div className="temp-api-url">{API_BASE_URL}</div>
              </div>
              <div className="temp-api-item">
                <div className="temp-api-label">Connection Status</div>
                <div className={`temp-api-status-badge ${isConnected ? 'connected' : 'disconnected'}`}>
                  {isConnected ? 'Connected' : 'Disconnected'}
                </div>
              </div>
              <div className="temp-api-item">
                <div className="temp-api-label">Total Readings</div>
                <div className="temp-api-count">{tempHistory.length}</div>
              </div>
            </div>
            
            <div className="temp-api-note">
              <p>
                <strong>Note:</strong> Data is fetched from the API endpoint shown above. The system
                automatically refreshes data every 30 seconds.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Reading Details Modal */}
      {showModal && selectedReading && (
        <div className="temp-modal-overlay" onClick={closeModal}>
          <div className="temp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="temp-modal-header">
              <h3>Reading Details</h3>
              <button className="temp-modal-close" onClick={closeModal}>
                <svg viewBox="0 0 24 24">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
              </button>
            </div>
            <div className="temp-modal-content">
              <div className="temp-modal-display">
                <div className="temp-modal-icon">{getTemperatureIcon(selectedReading.value)}</div>
                <div className="temp-modal-value">{selectedReading.value}°C</div>
                <div className="temp-modal-status">{getTemperatureStatus(selectedReading.value)}</div>
              </div>
              <div className="temp-modal-details">
                <div className="temp-modal-detail">
                  <span className="temp-modal-label">Sensor ID:</span>
                  <code>{selectedReading.sensor_id}</code>
                </div>
                <div className="temp-modal-detail">
                  <span className="temp-modal-label">Timestamp:</span>
                  <code>{new Date(selectedReading.timestamp).toLocaleString()}</code>
                </div>
                <div className="temp-modal-detail">
                  <span className="temp-modal-label">Unit:</span>
                  <code>{selectedReading.unit}</code>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Temperature; 
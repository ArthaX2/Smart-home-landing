import React, { useState, useEffect } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [animateElements, setAnimateElements] = useState(false);
  const [activeFAQ, setActiveFAQ] = useState(null);

  useEffect(() => {
    // Trigger animations after component mounts
    setTimeout(() => setAnimateElements(true), 100);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      // Reset status after 3 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 3000);
    }, 2000);
  };

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const faqData = [
    {
      question: "How does smart home automation work?",
      answer: "Smart home automation uses IoT (Internet of Things) devices that connect to your home network and can be controlled remotely through our mobile app or voice commands. Our system integrates seamlessly with your existing home infrastructure."
    },
    {
      question: "What devices are compatible with your system?",
      answer: "Our system is compatible with a wide range of devices including smart lights, thermostats, security cameras, door locks, and more. We support major protocols like Zigbee, Z-Wave, and Wi-Fi for maximum compatibility."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely! We use enterprise-grade encryption and security protocols to protect your personal data and home network. Your privacy is our top priority, and we never share your information with third parties."
    },
    {
      question: "Do you offer installation services?",
      answer: "Yes, we offer professional installation services for all our smart home products. Our certified technicians ensure everything is set up correctly and working perfectly, with full support and warranty coverage."
    },
    {
      question: "What kind of support do you provide?",
      answer: "We provide 24/7 customer support through multiple channels including phone, email, live chat, and in-app support. Our team of experts is always ready to help you with any questions or technical issues."
    },
    {
      question: "Can I control my smart home remotely?",
      answer: "Yes! Our mobile app allows you to control all your smart devices from anywhere in the world. You can monitor your home, adjust settings, and receive notifications about important events."
    }
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <div className="contact-hero-section">
        <div className="contact-hero-content">
          <h1 className="contact-hero-title">
            Get in
            <span className="contact-hero-accent">Touch</span>
          </h1>
          <p className="contact-hero-subtitle">
            Ready to transform your home with smart technology? Our team is here to help you every step of the way.
          </p>
          <div className="contact-hero-stats">
            <div className="contact-stat">
              <span className="contact-stat-number">24/7</span>
              <span className="contact-stat-label">Support</span>
            </div>
            <div className="contact-stat">
              <span className="contact-stat-number">15min</span>
              <span className="contact-stat-label">Response</span>
            </div>
            <div className="contact-stat">
              <span className="contact-stat-number">99%</span>
              <span className="contact-stat-label">Satisfaction</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Contact Information & Form */}
        <div className={`contact-main-section ${animateElements ? 'animate-in' : ''}`}>
          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info-section">
              <div className="contact-info-card">
                <div className="contact-info-header">
                  <h2>Contact Information</h2>
                  <p>We're here to help you create the perfect smart home experience</p>
                </div>
                
                <div className="contact-details">
                  <div className="contact-detail-item">
                    <div className="contact-detail-icon">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                      </svg>
                    </div>
                    <div className="contact-detail-content">
                      <h3>Address</h3>
                      <p>123 Smart Street<br />Tech City, TC 12345<br />United States</p>
                    </div>
                  </div>
                  
                  <div className="contact-detail-item">
                    <div className="contact-detail-icon">
                      <svg viewBox="0 0 24 24">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                      </svg>
                    </div>
                    <div className="contact-detail-content">
                      <h3>Email</h3>
                      <p>info@smarthome.com<br />support@smarthome.com</p>
                    </div>
                  </div>
                  
                  <div className="contact-detail-item">
                    <div className="contact-detail-icon">
                      <svg viewBox="0 0 24 24">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                      </svg>
                    </div>
                    <div className="contact-detail-content">
                      <h3>Phone</h3>
                      <p>+1 (555) 123-4567<br />+1 (555) 987-6543</p>
                    </div>
                  </div>
                  
                  <div className="contact-detail-item">
                    <div className="contact-detail-icon">
                      <svg viewBox="0 0 24 24">
                        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
                        <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                      </svg>
                    </div>
                    <div className="contact-detail-content">
                      <h3>Business Hours</h3>
                      <p>Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 10:00 AM - 4:00 PM<br />Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-section">
              <div className="contact-form-card">
                <div className="contact-form-header">
                  <h2>Send us a Message</h2>
                  <p>We'd love to hear from you. Fill out the form below and we'll get back to you as soon as possible.</p>
                </div>
                
                {submitStatus === 'success' && (
                  <div className="contact-success">
                    <div className="success-icon">
                      <svg viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                      </svg>
                    </div>
                    <h3>Message Sent!</h3>
                    <p>Thank you for your message! We'll get back to you soon.</p>
                  </div>
                )}
                
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="contact-input"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="contact-input"
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="contact-input"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="subject">Subject *</label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="contact-input"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="sales">Sales Question</option>
                        <option value="support">Technical Support</option>
                        <option value="partnership">Partnership</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="5"
                      required
                      className="contact-textarea"
                      placeholder="Tell us about your project or question..."
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="contact-submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="submit-spinner"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <svg className="send-icon" viewBox="0 0 24 24">
                          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                        </svg>
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="contact-faq-section">
          <div className="faq-header">
            <h2>Frequently Asked Questions</h2>
            <p>Find answers to common questions about our smart home solutions</p>
          </div>
          
          <div className="faq-grid">
            {faqData.map((faq, index) => (
              <div 
                key={index}
                className={`faq-item ${activeFAQ === index ? 'active' : ''}`}
                onClick={() => toggleFAQ(index)}
              >
                <div className="faq-question">
                  <h3>{faq.question}</h3>
                  <div className="faq-toggle">
                    <svg className="faq-icon" viewBox="0 0 24 24">
                      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                    </svg>
                  </div>
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Contact Methods */}
        <div className="contact-methods-section">
          <div className="contact-methods-grid">
            <div className="contact-method-card">
              <div className="method-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3>Live Chat</h3>
              <p>Get instant help from our support team</p>
              <button className="method-btn">Start Chat</button>
            </div>
            
            <div className="contact-method-card">
              <div className="method-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <h3>Email Support</h3>
              <p>Send us a detailed message</p>
              <button className="method-btn">Send Email</button>
            </div>
            
            <div className="contact-method-card">
              <div className="method-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <h3>Phone Support</h3>
              <p>Call us for immediate assistance</p>
              <button className="method-btn">Call Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact; 
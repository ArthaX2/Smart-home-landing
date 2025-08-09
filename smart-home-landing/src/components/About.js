import React, { useState, useEffect } from 'react';
import './About.css';

const About = () => {
  const [animateElements, setAnimateElements] = useState(false);
  const [activeValue, setActiveValue] = useState(null);
  const [statsCount, setStatsCount] = useState({
    customers: 0,
    devices: 0,
    savings: 0,
    support: 0
  });

  useEffect(() => {
    // Trigger animations after component mounts
    setTimeout(() => setAnimateElements(true), 100);
    
    // Animate stats counting
    const animateStats = () => {
      const targetStats = {
        customers: 10000,
        devices: 50,
        savings: 30,
        support: 24
      };
      
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;
      
      let currentStep = 0;
      
      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        
        setStatsCount({
          customers: Math.floor(targetStats.customers * progress),
          devices: Math.floor(targetStats.devices * progress),
          savings: Math.floor(targetStats.savings * progress),
          support: Math.floor(targetStats.support * progress)
        });
        
        if (currentStep >= steps) {
          clearInterval(interval);
        }
      }, stepDuration);
    };
    
    setTimeout(animateStats, 1000);
  }, []);

  const values = [
    {
      icon: "💡",
      title: "Innovation",
      description: "Constantly pushing boundaries to create the next generation of smart home technology.",
      color: "#1a1a1a"
    },
    {
      icon: "🤝",
      title: "Customer First",
      description: "Every decision we make is centered around improving the customer experience.",
      color: "#2d2d2d"
    },
    {
      icon: "🌱",
      title: "Sustainability",
      description: "Committed to creating eco-friendly solutions that help protect our planet.",
      color: "#404040"
    },
    {
      icon: "🔒",
      title: "Security",
      description: "Your privacy and security are our top priorities in everything we build.",
      color: "#525252"
    }
  ];

  const team = [
    {
      name: "Alexandra Chen",
      role: "CEO & Co-Founder",
      description: "Former Apple engineer with 15+ years in consumer electronics and IoT. Led development of multiple smart home platforms.",
      avatar: "👩‍💼",
      experience: "15+ years",
      background: "Stanford CS, MIT MBA",
      achievements: ["Ex-Apple Engineer", "IoT Pioneer", "Forbes 30 Under 30"]
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO & Co-Founder",
      description: "Expert in AI/ML and embedded systems. Previously led engineering teams at Google and Tesla.",
      avatar: "👨‍💻",
      experience: "12+ years",
      background: "UC Berkeley CS, Stanford PhD",
      achievements: ["AI/ML Specialist", "Ex-Google/Tesla", "50+ Patents"]
    },
    {
      name: "Dr. Sarah Kim",
      role: "Head of Product Design",
      description: "Award-winning UX designer specializing in human-centered design for smart home interfaces.",
      avatar: "👩‍🎨",
      experience: "10+ years",
      background: "Parsons Design, Harvard Design",
      achievements: ["Red Dot Award", "IDEA Winner", "Apple Design Award"]
    },
    {
      name: "David Thompson",
      role: "VP of Engineering",
      description: "Full-stack engineering leader with expertise in cloud infrastructure and IoT protocols.",
      avatar: "👨‍🔬",
      experience: "14+ years",
      background: "MIT CS, Stanford MS",
      achievements: ["Cloud Architecture", "IoT Protocols", "Open Source Contributor"]
    },
    {
      name: "Priya Patel",
      role: "Head of Marketing",
      description: "Digital marketing strategist with deep experience in consumer electronics and brand building.",
      avatar: "👩‍💼",
      experience: "8+ years",
      background: "NYU Marketing, Columbia MBA",
      achievements: ["Brand Strategy", "Growth Marketing", "Cannes Lions Winner"]
    },
    {
      name: "James Wilson",
      role: "Lead Hardware Engineer",
      description: "Specialist in embedded systems and IoT hardware design with focus on energy efficiency.",
      avatar: "👨‍🔧",
      experience: "11+ years",
      background: "Georgia Tech EE, Caltech MS",
      achievements: ["Hardware Design", "Energy Efficiency", "IEEE Member"]
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero-section">
        <div className="about-hero-content">
          <h1 className="about-hero-title">
            About
            <span className="about-hero-accent">SmartHome</span>
          </h1>
          <p className="about-hero-subtitle">
            Leading the future of home automation with innovative IoT solutions and Apple-inspired design
          </p>
          <div className="about-hero-stats">
            <div className="about-stat">
              <span className="about-stat-number">{statsCount.customers.toLocaleString()}+</span>
              <span className="about-stat-label">Happy Customers</span>
            </div>
            <div className="about-stat">
              <span className="about-stat-number">{statsCount.devices}+</span>
              <span className="about-stat-label">Smart Devices</span>
            </div>
            <div className="about-stat">
              <span className="about-stat-number">{statsCount.savings}%</span>
              <span className="about-stat-label">Energy Savings</span>
            </div>
            <div className="about-stat">
              <span className="about-stat-number">{statsCount.support}/7</span>
              <span className="about-stat-label">Support</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Story Section */}
        <div className={`about-story-section ${animateElements ? 'animate-in' : ''}`}>
          <div className="about-story-card">
            <div className="story-header">
              <h2>Our Story</h2>
              <p>Pioneering the future of smart living since 2020</p>
            </div>
            <div className="story-content">
              <div className="story-text">
                <p>
                  Founded in 2020, SmartHome has been at the forefront of the home automation revolution. 
                  We started with a simple mission: to make homes smarter, safer, and more energy-efficient 
                  through cutting-edge technology.
                </p>
                <p>
                  Today, we serve thousands of customers worldwide, providing comprehensive smart home 
                  solutions that transform the way people live. Our team of engineers, designers, and 
                  IoT experts work tirelessly to create innovative products that seamlessly integrate 
                  into your daily life.
                </p>
              </div>
              <div className="story-visual">
                <div className="story-timeline">
                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>2020</h4>
                      <p>Company Founded</p>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>2021</h4>
                      <p>First Product Launch</p>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>2022</h4>
                      <p>10,000+ Customers</p>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>2024</h4>
                      <p>Global Expansion</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="about-mission-section">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To democratize smart home technology by making it accessible, affordable, and 
                user-friendly for everyone. We believe that every home deserves to be smart.
              </p>
            </div>
            
            <div className="vision-card">
              <div className="vision-icon">🔮</div>
              <h3>Our Vision</h3>
              <p>
                To be the global leader in smart home automation, creating a world where 
                technology enhances human comfort, security, and sustainability.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="about-values-section">
          <div className="values-header">
            <h2>Our Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          
          <div className="values-grid">
            {values.map((value, index) => (
              <div 
                key={index}
                className={`value-card ${activeValue === index ? 'active' : ''}`}
                onMouseEnter={() => setActiveValue(index)}
                onMouseLeave={() => setActiveValue(null)}
                style={{ '--value-color': value.color }}
              >
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
                <div className="value-overlay"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="about-team-section">
          <div className="team-header">
            <h2>Our Leadership Team</h2>
            <p>Meet the visionaries and experts driving innovation in smart home technology</p>
          </div>
          
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-member-card">
                <div className="member-avatar">{member.avatar}</div>
                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p className="member-role">{member.role}</p>
                  <p className="member-description">{member.description}</p>
                  <div className="member-details">
                    <div className="member-background">
                      <span className="detail-label">Education:</span>
                      <span className="detail-value">{member.background}</span>
                    </div>
                    <div className="member-experience">
                      <span className="experience-badge">{member.experience}</span>
                    </div>
                  </div>
                  <div className="member-achievements">
                    {member.achievements.map((achievement, idx) => (
                      <span key={idx} className="achievement-tag">{achievement}</span>
                    ))}
                  </div>
                </div>
                <div className="member-overlay">
                  <div className="member-social">
                    <button className="social-btn">LinkedIn</button>
                    <button className="social-btn">Portfolio</button>
                    <button className="social-btn">Contact</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Section */}
        <div className="about-tech-section">
          <div className="tech-card">
            <div className="tech-header">
              <h2>Our Technology</h2>
              <p>Built with cutting-edge IoT and AI technologies</p>
            </div>
            
            <div className="tech-grid">
              <div className="tech-item">
                <div className="tech-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h3>IoT Integration</h3>
                <p>Seamless connectivity across all your smart devices</p>
              </div>
              
              <div className="tech-item">
                <div className="tech-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                </div>
                <h3>AI & Machine Learning</h3>
                <p>Intelligent automation that learns your preferences</p>
              </div>
              
              <div className="tech-item">
                <div className="tech-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
                  </svg>
                </div>
                <h3>Security First</h3>
                <p>Enterprise-grade encryption and privacy protection</p>
              </div>
              
              <div className="tech-item">
                <div className="tech-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h3>Cloud Platform</h3>
                <p>Scalable cloud infrastructure for reliable performance</p>
              </div>
            </div>
          </div>
        </div>

        {/* Awards & Recognition */}
        <div className="about-awards-section">
          <div className="awards-header">
            <h2>Awards & Recognition</h2>
            <p>Industry recognition for our innovative solutions</p>
          </div>
          
          <div className="awards-grid">
            <div className="award-card">
              <div className="award-icon">🏆</div>
              <h3>Best Smart Home Solution 2023</h3>
              <p>IoT Innovation Awards</p>
            </div>
            
            <div className="award-card">
              <div className="award-icon">⭐</div>
              <h3>Customer Choice Award</h3>
              <p>Consumer Electronics Association</p>
            </div>
            
            <div className="award-card">
              <div className="award-icon">🌱</div>
              <h3>Green Technology Award</h3>
              <p>Environmental Innovation Summit</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About; 
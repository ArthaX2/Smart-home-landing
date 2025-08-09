// Home.js - Lutron Style
import React, { useEffect, useState, useRef } from "react";
import "./Home.css";
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  const [activeCategory, setActiveCategory] = useState("Residential");
  const [activeCard, setActiveCard] = useState(null);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [expandedCard, setExpandedCard] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [modalCard, setModalCard] = useState(null);
  const [videoScale, setVideoScale] = useState(1);
  const videoRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const hero = videoRef.current;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const scrollY = window.scrollY || window.pageYOffset;
      const shrinkStart = 0; // px from top
      const shrinkEnd = 400; // px scrolled before min scale
      let scale = 1;
      if (scrollY > shrinkStart) {
        scale = Math.max(0.06, 1 - (scrollY - shrinkStart) / (shrinkEnd - shrinkStart));
      }
      setVideoScale(scale);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
  };

  const handleCardClick = (card) => {
    setActiveCard(card);
    setOverlayVisible(true);
  };

  const handleOverlayClose = () => {
    setOverlayVisible(false);
    setTimeout(() => setActiveCard(null), 400); // match CSS transition
  };

  const handleExpand = (card) => {
    setExpandedCard(card);
  };

  const handleCollapse = () => {
    setExpandedCard(null);
  };

  const cards = [
    {
      key: 'ai',
      title: 'Apple Intelligence',
      subtitle: 'AI-opening possibilities.',
      image: 'https://www.apple.com/v/iphone/home/bn/images/overview/ai/ai_hero__f6gk6x4x6y2y_large.jpg',
      bgClass: 'card-bg-dark',
      textColor: 'white',
    },
    {
      key: 'camera',
      title: 'Cutting-Edge Cameras',
      subtitle: 'Picture your best photos and videos.',
      image: 'https://www.apple.com/v/iphone/home/bn/images/overview/camera/camera_hero__d1tfa5zby7e6_large.jpg',
      bgClass: 'card-bg-blue',
      textColor: 'white',
    },
    {
      key: 'chip',
      title: 'Chip and Battery Life',
      subtitle: 'Fast that lasts.',
      image: 'https://www.apple.com/v/iphone/home/bn/images/overview/chip/chip_hero__b1tfa5zby7e6_large.jpg',
      bgClass: 'card-bg-brown',
      textColor: 'white',
    },
    {
      key: 'design',
      title: 'Innovation',
      subtitle: 'Beautiful and durable, by design.',
      image: 'https://www.apple.com/v/iphone/home/bn/images/overview/design/design_hero__b1tfa5zby7e6_large.jpg',
      bgClass: 'card-bg-light',
      textColor: 'black',
    },
  ];

  // Card data for modal
  const cardDetails = [
    {
      key: 'ai',
      title: 'Apple Intelligence',
      subtitle: 'AI-opening possibilities.',
      headline: 'Smarter than ever.',
      details: 'Experience the next generation of smart home intelligence with seamless integration and automation.',
      image: 'https://images.unsplash.com/photo-1610438235354-a6ae5528385c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MXxzZWFyY2h8MXx8YXBwbGUlMjBhaXJwb2RzfHwwfHx8fDE2Mjc4NDkxMjM&ixlib=rb-1.2.1&q=80&w=1080',
    },
    {
      key: 'camera',
      title: 'Cutting-Edge Cameras',
      subtitle: 'Picture your best photos and videos.',
      headline: 'Stunning made simple.',
      details: 'The advanced cameras in our smart home system automatically capture phenomenal photos with great detail and color. Want to take the perfect shot in record time? Our system gives you an easier way to quickly access camera tools.',
      image: 'https://images.samsung.com/is/image/samsung/assets/id/tvs/2024/2024-tvs-pcd-f03-neo-qled-8k-mo.jpg?$720_N_JPG$',
    },
    {
      key: 'chip',
      title: 'Chip and Battery Life',
      subtitle: 'Fast that lasts.',
      headline: 'Performance that endures.',
      details: 'Our advanced chip and battery technology ensures your smart home runs fast and efficiently, all day long.',
      image: 'https://wallpaper.dog/large/20420740.jpg',
    },
    {
      key: 'design',
      title: 'Innovation',
      subtitle: 'Beautiful and durable, by design.',
      headline: 'Design meets durability.',
      details: 'Our products are crafted to be both beautiful and durable, fitting seamlessly into your home environment.',
      image: 'https://tse3.mm.bing.net/th/id/OIP.6MDCI6IiLA2o4QcrLHsGhAHaHa?cb=thfc1&w=856&h=856&rs=1&pid=ImgDetMain&o=7&rm=3',
    },
  ];

  // Product lineup data
  const products = [
    {
      key: 'smart-light',
      name: 'Smart Light Pro',
      tagline: 'The ultimate smart lighting.',
      price: 'From $99',
      colorDots: ['#f5d97a', '#eaeaea', '#222'],
      logo: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="20" fill="#f5d97a"/><path d="M24 14v10" stroke="#222" strokeWidth="2" strokeLinecap="round"/><circle cx="24" cy="32" r="2" fill="#222"/></svg>
      ),
      features: [
        { icon: <svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" stroke="#222" strokeWidth="2" fill="none"/><path d="M16 8v8" stroke="#222" strokeWidth="2" strokeLinecap="round"/><circle cx="16" cy="22" r="1.5" fill="#222"/></svg>, text: 'Voice Control' },
        { icon: <svg width="32" height="32" viewBox="0 0 32 32"><rect x="8" y="8" width="16" height="16" rx="4" stroke="#222" strokeWidth="2" fill="none"/></svg>, text: 'Energy Efficient' },
        { icon: <svg width="32" height="32" viewBox="0 0 32 32"><path d="M8 16h16" stroke="#222" strokeWidth="2" strokeLinecap="round"/><path d="M16 8v16" stroke="#222" strokeWidth="2" strokeLinecap="round"/></svg>, text: 'Custom Scenes' },
        { icon: <svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" stroke="#222" strokeWidth="2" fill="none"/><path d="M12 20l8-8" stroke="#222" strokeWidth="2" strokeLinecap="round"/></svg>, text: 'Long Life' },
      ],
    },
    {
      key: 'smart-thermo',
      name: 'ThermoSense',
      tagline: 'Total climate control.',
      price: 'From $149',
      colorDots: ['#b3c6e7', '#eaeaea', '#222'],
      logo: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect x="12" y="8" width="24" height="32" rx="12" fill="#b3c6e7"/><circle cx="24" cy="32" r="6" fill="#222"/></svg>
      ),
      features: [
        { icon: <svg width="32" height="32" viewBox="0 0 32 32"><rect x="8" y="8" width="16" height="16" rx="8" stroke="#222" strokeWidth="2" fill="none"/><circle cx="16" cy="16" r="4" fill="#222"/></svg>, text: 'Auto Scheduling' },
        { icon: <svg width="32" height="32" viewBox="0 0 32 32"><path d="M16 8v16" stroke="#222" strokeWidth="2" strokeLinecap="round"/><path d="M8 16h16" stroke="#222" strokeWidth="2" strokeLinecap="round"/></svg>, text: 'Remote Control' },
        { icon: <svg width="32" height="32" viewBox="0 0 32 32"><rect x="8" y="8" width="16" height="16" rx="4" stroke="#222" strokeWidth="2" fill="none"/></svg>, text: 'Energy Saving' },
        { icon: <svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" stroke="#222" strokeWidth="2" fill="none"/><path d="M12 20l8-8" stroke="#222" strokeWidth="2" strokeLinecap="round"/></svg>, text: 'Smart Alerts' },
      ],
    },
    {
      key: 'smart-cam',
      name: 'SecureCam',
      tagline: 'Your home, always in sight.',
      price: 'From $89',
      colorDots: ['#eaeaea', '#222', '#b3c6e7'],
      logo: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect x="8" y="16" width="32" height="16" rx="8" fill="#222"/><circle cx="24" cy="24" r="6" fill="#eaeaea"/></svg>
      ),
      features: [
        { icon: <svg width="32" height="32" viewBox="0 0 32 32"><rect x="8" y="8" width="16" height="16" rx="8" stroke="#222" strokeWidth="2" fill="none"/><circle cx="16" cy="16" r="4" fill="#222"/></svg>, text: 'HD Video' },
        { icon: <svg width="32" height="32" viewBox="0 0 32 32"><path d="M16 8v16" stroke="#222" strokeWidth="2" strokeLinecap="round"/><path d="M8 16h16" stroke="#222" strokeWidth="2" strokeLinecap="round"/></svg>, text: 'Night Vision' },
        { icon: <svg width="32" height="32" viewBox="0 0 32 32"><rect x="8" y="8" width="16" height="16" rx="4" stroke="#222" strokeWidth="2" fill="none"/></svg>, text: 'Motion Alerts' },
        { icon: <svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" stroke="#222" strokeWidth="2" fill="none"/><path d="M12 20l8-8" stroke="#222" strokeWidth="2" strokeLinecap="round"/></svg>, text: 'Cloud Storage' },
      ],
    },
  ];

  return (
    <div className="homepage">
      {/* Apple-style Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Smart Home</h1>
          <p className="hero-subtitle">Experience the future of living with seamless automation and elegant design.</p>
        </div>
      </section>
      
      {/* Full-Width Video Hero (under welcome text) */}
      <div
        ref={videoRef}
        className="hero-video-container"
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: '#f7f7fa',
          height: '60vh',
          minHeight: '320px',
          transition: 'height 0.3s, padding 0.3s',
          paddingLeft: `${Math.round((1 - videoScale) * 60 + 40)}px`,
          paddingRight: `${Math.round((1 - videoScale) * 60 + 40)}px`,
          willChange: 'transform, padding',
        }}
      >
        <video
          className="hero-video"
          src="https://www.w3schools.com/html/mov_bbb.mp4"
          autoPlay
          loop
          muted
          playsInline
          style={{
            width: `${Math.max(100 * videoScale, 60)}%`,
            height: '100%',
            objectFit: 'cover',
            transition: 'width 0.3s, height 0.3s',
          }}
        />
      </div>
      
      {/* Featured Sections */}
      <section className="featured-sections">
        <div className="container">
          <h2 style={{textAlign: 'center', marginBottom: '40px', color: '#333'}}>Featured Products</h2>
          <div className="apple-promo-cards">
            {/* Card 1 */}
            <div className="apple-card apple-card-dark" style={{backgroundImage: "url('https://images.unsplash.com/photo-1610438235354-a6ae5528385c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MXxzZWFyY2h8MXx8YXBwbGUlMjBhaXJwb2RzfHwwfHx8fDE2Mjc4NDkxMjM&ixlib=rb-1.2.1&q=80&w=1080')"}} onClick={() => setModalCard(cardDetails[0])}>
              <div className="apple-card-overlay">
                <div className="apple-card-subtitle">Apple Intelligence</div>
                <div className="apple-card-title">AI-opening possibilities.<sup>1</sup></div>
                <div className="apple-card-plus">+</div>
              </div>
            </div>
            {/* Card 2 */}
            <div className="apple-card apple-card-blue" style={{backgroundImage: "url('https://images.samsung.com/is/image/samsung/assets/id/tvs/2024/2024-tvs-pcd-f03-neo-qled-8k-mo.jpg?$720_N_JPG$')"}} onClick={() => setModalCard(cardDetails[1])}>
              <div className="apple-card-overlay">
                <div className="apple-card-subtitle">Cutting-Edge Cameras</div>
                <div className="apple-card-title">Picture your best photos and videos.</div>
                <div className="apple-card-plus">+</div>
              </div>
            </div>
            {/* Card 3 */}
            <div className="apple-card apple-card-gold" style={{backgroundImage: "url('https://wallpaper.dog/large/20420740.jpg')"}} onClick={() => setModalCard(cardDetails[2])}>
              <div className="apple-card-overlay">
                <div className="apple-card-subtitle">Chip and Battery Life</div>
                <div className="apple-card-title">Fast that lasts.</div>
                <div className="apple-card-plus">+</div>
              </div>
            </div>
            {/* Card 4 */}
            <div className="apple-card apple-card-light" style={{backgroundImage: "url('https://tse3.mm.bing.net/th/id/OIP.6MDCI6IiLA2o4QcrLHsGhAHaHa?cb=thfc1&w=856&h=856&rs=1&pid=ImgDetMain&o=7&rm=3')"}} onClick={() => setModalCard(cardDetails[3])}>
              <div className="apple-card-overlay">
                <div className="apple-card-subtitle">Innovation</div>
                <div className="apple-card-title">Beautiful and durable, by design.</div>
                <div className="apple-card-plus">+</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Product Lineup Section */}
      <section className="product-lineup-section">
        <h2 className="product-lineup-title">Explore the lineup.</h2>
        <div className="product-lineup-grid">
          {products.map((product, idx) => (
            <div className="product-card" key={product.key} data-aos="fade-up" data-aos-delay={idx * 100}>
              <div className="product-logo">{product.logo}</div>
              <div className="product-name">{product.name}</div>
              <div className="product-tagline">{product.tagline}</div>
              <div className="product-price">{product.price}</div>
              <div className="product-buttons">
                <button className="btn-primary">Learn more</button>
                <button className="btn-link">Buy &gt;</button>
              </div>
              <div className="product-dots">
                {product.colorDots.map((color, i) => (
                  <span key={i} className="product-dot" style={{background: color}}></span>
                ))}
              </div>
            </div>
          ))}
        </div>
        {/* Feature Comparison Grid */}
        <div className="product-feature-grid">
          {products.map((product, idx) => (
            <div className="product-feature-col" key={product.key} data-aos="fade-up" data-aos-delay={200 + idx * 100}>
              {product.features.map((feature, i) => (
                <div className="product-feature-row" key={i}>
                  <span className="product-feature-icon">{feature.icon}</span>
                  <span className="product-feature-text">{feature.text}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
      {/* Modal Popup */}
      {modalCard && (
        <div className="apple-modal-bg" onClick={() => setModalCard(null)}>
          <div className="apple-modal" onClick={e => e.stopPropagation()}>
            <button className="apple-modal-close" onClick={() => setModalCard(null)}>&times;</button>
            <div className="apple-modal-header">
              <div className="apple-modal-subtitle">{modalCard.title}</div>
              <div className="apple-modal-title">{modalCard.subtitle}</div>
            </div>
            <div className="apple-modal-content">
              <div className="apple-modal-headline">{modalCard.headline}</div>
              <div className="apple-modal-details">
                <div className="apple-modal-text">{modalCard.details}</div>
                <img className="apple-modal-image" src={modalCard.image} alt={modalCard.title} />
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Additional Content Sections */}
      <section className="content-sections">
        <div className="container">
          <div className="content-grid">
            <div className="content-card" data-aos="fade-up">
              <div className="content-image smart-lighting">
                <div className="content-overlay">
                  <h3>Smart Lighting Solutions</h3>
                  <p>Transform your space with intelligent lighting that adapts to your lifestyle</p>
                  <button className="content-btn">Learn More</button>
                </div>
              </div>
            </div>
            <div className="content-card" data-aos="fade-up" data-aos-delay="100">
              <div className="content-image automation">
                <div className="content-overlay">
                  <h3>Home Automation</h3>
                  <p>Control every aspect of your home with our advanced automation systems</p>
                  <button className="content-btn">Explore</button>
                </div>
              </div>
            </div>
            <div className="content-card" data-aos="fade-up" data-aos-delay="200">
              <div className="content-image security">
                <div className="content-overlay">
                  <h3>Security & Monitoring</h3>
                  <p>Keep your home safe with 24/7 monitoring and smart security features</p>
                  <button className="content-btn">Discover</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content" data-aos="zoom-in">
            <h2>Ready to Transform Your Home?</h2>
            <p>Experience the future of smart living with our comprehensive solutions</p>
            <div className="cta-buttons">
              <button className="btn-primary">Get Started</button>
              <button className="btn-secondary">Schedule Consultation</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

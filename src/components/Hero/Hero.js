import React from 'react';
import { useNavigate } from 'react-router-dom';
import AnimatedSection from '../AnimatedSection';
import AnimatedItem from '../AnimatedItem';
import './Hero.css';

const Hero = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    // Scroll ke Contact section jika di home page
    if (window.location.pathname === '/') {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Jika di page lain, navigate ke home dengan hash
      navigate('/#contact');
    }
  };

  const handleLearnMore = () => {
    // Scroll ke About section jika di home page
    if (window.location.pathname === '/') {
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Jika di page lain, navigate ke home dengan hash
      navigate('/#about');
    }
  };

  const handleExploreServices = () => {
    // Scroll ke Services section jika di home page
    if (window.location.pathname === '/') {
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Jika di page lain, navigate ke home dengan hash
      navigate('/#services');
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-content">
          <AnimatedSection 
            className="hero-text"
            direction="left"
            delay={0.2}
          >
            <AnimatedItem direction="up" delay={0.3}>
              <h1 className="hero-title">
                Innovating for a <span className="highlight">Better Future</span>
              </h1>
            </AnimatedItem>
            
            <AnimatedItem direction="up" delay={0.5}>
              <p className="hero-description">
                We are a leading company dedicated to delivering exceptional solutions 
                that drive growth and success for our clients worldwide.
              </p>
            </AnimatedItem>
            
            <AnimatedItem direction="up" delay={0.7}>
              <div className="hero-buttons">
                <button 
                  className="btn btn-primary"
                  onClick={handleGetStarted}
                >
                  Get Started
                </button>
                <button 
                  className="btn btn-secondary"
                  onClick={handleLearnMore}
                >
                  Learn More
                </button>
                <button 
                  className="btn btn-tertiary"
                  onClick={handleExploreServices}
                >
                  Our Services
                </button>
              </div>
            </AnimatedItem>
          </AnimatedSection>
          
          <AnimatedSection 
            className="hero-visual"
            direction="right"
            delay={0.4}
          >
            <AnimatedItem direction="up" delay={0.8}>
              <div className="floating-card card-1">
                <div className="card-icon">🚀</div>
                <h4>Innovation</h4>
              </div>
            </AnimatedItem>
            
            <AnimatedItem direction="up" delay={1.0}>
              <div className="floating-card card-2">
                <div className="card-icon">💡</div>
                <h4>Creativity</h4>
              </div>
            </AnimatedItem>
            
            <AnimatedItem direction="up" delay={1.2}>
              <div className="floating-card card-3">
                <div className="card-icon">🌟</div>
                <h4>Excellence</h4>
              </div>
            </AnimatedItem>
            
            <AnimatedItem direction="up" delay={1.4}>
              <div className="floating-card card-4">
                <div className="card-icon">⚡</div>
                <h4>Speed</h4>
              </div>
            </AnimatedItem>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Hero;
import React from 'react';
import { FaRocket, FaUsers, FaAward, FaChartLine } from 'react-icons/fa';
import AnimatedSection from '../AnimatedSection';
import AnimatedItem from '../AnimatedItem';
import './About.css';

const About = () => {
  const features = [
    {
      icon: <FaRocket />,
      title: 'Innovation',
      description: 'Pioneering new solutions and approaches'
    },
    {
      icon: <FaUsers />,
      title: 'Collaboration',
      description: 'Working together to achieve greatness'
    },
    {
      icon: <FaAward />,
      title: 'Excellence',
      description: 'Committed to the highest standards'
    },
    {
      icon: <FaChartLine />,
      title: 'Growth',
      description: 'Helping businesses scale and succeed'
    }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <AnimatedSection className="about-content" direction="up" threshold={0.2}>
          <div className="about-text">
            <AnimatedItem direction="up" delay={0.1}>
              <h2 className="section-title">About Our Company</h2>
            </AnimatedItem>
            
            <AnimatedItem direction="up" delay={0.2}>
              <p className="about-description">
                Founded in 2010, we have been at the forefront of digital innovation, 
                helping businesses transform and thrive in the digital age. Our team 
                of experts is committed to delivering cutting-edge solutions that 
                drive real results for our clients.
              </p>
            </AnimatedItem>
            
            <AnimatedSection className="features-grid" direction="up" threshold={0.1}>
              {features.map((feature, index) => (
                <AnimatedItem 
                  key={index} 
                  direction="up" 
                  delay={0.1 + index * 0.1}
                >
                  <div className="feature-item">
                    <div className="feature-icon">
                      {feature.icon}
                    </div>
                    <div className="feature-content">
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                </AnimatedItem>
              ))}
            </AnimatedSection>

            <AnimatedSection className="stats" direction="up" delay={0.4}>
              <AnimatedItem direction="scale" delay={0.5}>
                <div className="stat">
                  <h3>500+</h3>
                  <p>Projects Completed</p>
                </div>
              </AnimatedItem>
              
              <AnimatedItem direction="scale" delay={0.6}>
                <div className="stat">
                  <h3>50+</h3>
                  <p>Team Members</p>
                </div>
              </AnimatedItem>
              
              <AnimatedItem direction="scale" delay={0.7}>
                <div className="stat">
                  <h3>10+</h3>
                  <p>Years Experience</p>
                </div>
              </AnimatedItem>
            </AnimatedSection>
          </div>
          
          <AnimatedSection 
            className="about-visual"
            direction="left"
            delay={0.3}
          >
            <div className="visual-container">
              <AnimatedItem direction="scale" delay={0.5}>
                <div className="main-visual">
                  <div className="visual-content">
                    <h4>Our Workspace</h4>
                    <p>Modern environment for creative innovation</p>
                  </div>
                </div>
              </AnimatedItem>
              
              <div className="visual-grid">
                <AnimatedItem direction="up" delay={0.6}>
                  <div className="grid-item item-1">
                    <div className="grid-content">
                      <FaUsers className="grid-icon" />
                      <span>Team</span>
                    </div>
                  </div>
                </AnimatedItem>
                
                <AnimatedItem direction="up" delay={0.7}>
                  <div className="grid-item item-2">
                    <div className="grid-content">
                      <FaRocket className="grid-icon" />
                      <span>Projects</span>
                    </div>
                  </div>
                </AnimatedItem>
                
                <AnimatedItem direction="up" delay={0.8}>
                  <div className="grid-item item-3">
                    <div className="grid-content">
                      <FaAward className="grid-icon" />
                      <span>Awards</span>
                    </div>
                  </div>
                </AnimatedItem>
                
                <AnimatedItem direction="up" delay={0.9}>
                  <div className="grid-item item-4">
                    <div className="grid-content">
                      <FaChartLine className="grid-icon" />
                      <span>Growth</span>
                    </div>
                  </div>
                </AnimatedItem>
              </div>
            </div>
          </AnimatedSection>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;
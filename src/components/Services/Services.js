import React from 'react';
import { FaCode, FaPalette, FaMobile, FaChartLine } from 'react-icons/fa';
import AnimatedSection from '../AnimatedSection';
import AnimatedItem from '../AnimatedItem';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaCode />,
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies and best practices.',
      features: ['React.js', 'Node.js', 'MongoDB']
    },
    {
      icon: <FaPalette />,
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive designs that enhance user experience and engagement.',
      features: ['Figma', 'Adobe XD', 'Prototyping']
    },
    {
      icon: <FaMobile />,
      title: 'Mobile Apps',
      description: 'Cross-platform mobile applications for iOS and Android devices.',
      features: ['React Native', 'Flutter', 'PWA']
    },
    {
      icon: <FaChartLine />,
      title: 'Digital Marketing',
      description: 'Data-driven marketing strategies to grow your business online.',
      features: ['SEO', 'Social Media', 'Analytics']
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <AnimatedSection className="services-header" direction="up">
          <AnimatedItem direction="up" delay={0.1}>
            <h2 className="section-title">Our Services</h2>
          </AnimatedItem>
          
          <AnimatedItem direction="up" delay={0.2}>
            <p className="section-subtitle">
              We offer comprehensive solutions to help your business succeed in the digital world.
            </p>
          </AnimatedItem>
        </AnimatedSection>
        
        <AnimatedSection className="services-grid" direction="up" threshold={0.1}>
          {services.map((service, index) => (
            <AnimatedItem 
              key={index} 
              direction="up" 
              delay={0.1 + index * 0.1}
            >
              <div className="service-card">
                <div className="service-icon">
                  {service.icon}
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Services;
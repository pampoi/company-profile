import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import AnimatedSection from '../AnimatedSection';
import AnimatedItem from '../AnimatedItem';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: 'Phone',
      details: '+1 (555) 123-4567',
      description: 'Mon to Fri 9am to 6pm'
    },
    {
      icon: <FaEnvelope />,
      title: 'Email',
      details: 'info@company.com',
      description: 'Send us your query anytime!'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Address',
      details: '123 Business Street',
      description: 'San Francisco, CA 94107'
    },
    {
      icon: <FaClock />,
      title: 'Working Hours',
      details: '9:00 AM - 6:00 PM',
      description: 'Monday to Friday'
    }
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <AnimatedSection className="contact-header" direction="up">
          <AnimatedItem direction="up" delay={0.1}>
            <h2 className="section-title">Get In Touch</h2>
          </AnimatedItem>
          
          <AnimatedItem direction="up" delay={0.2}>
            <p className="section-subtitle">
              Ready to start your project? Contact us today and let's make something amazing together.
            </p>
          </AnimatedItem>
        </AnimatedSection>

        <AnimatedSection className="contact-content" direction="up" threshold={0.1}>
          <AnimatedSection 
            className="contact-info"
            direction="right"
            delay={0.3}
          >
            <AnimatedItem direction="up" delay={0.4}>
              <h3>Let's talk about your project</h3>
            </AnimatedItem>
            
            <AnimatedItem direction="up" delay={0.5}>
              <p>
                We're here to help you bring your ideas to life. Get in touch with us 
                and let's discuss how we can work together to achieve your goals.
              </p>
            </AnimatedItem>
            
            <div className="contact-methods">
              {contactInfo.map((item, index) => (
                <AnimatedItem 
                  key={index} 
                  direction="up" 
                  delay={0.6 + index * 0.1}
                >
                  <div className="contact-method">
                    <div className="contact-icon">
                      {item.icon}
                    </div>
                    <div className="contact-details">
                      <h4>{item.title}</h4>
                      <p className="detail-main">{item.details}</p>
                      <p className="detail-sub">{item.description}</p>
                    </div>
                  </div>
                </AnimatedItem>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection 
            className="contact-form-container"
            direction="left"
            delay={0.4}
          >
            <AnimatedItem direction="scale" delay={0.6}>
              <form className="contact-form" onSubmit={handleSubmit}>
                <AnimatedItem direction="up" delay={0.7}>
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                </AnimatedItem>

                <AnimatedItem direction="up" delay={0.8}>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email address"
                    />
                  </div>
                </AnimatedItem>

                <AnimatedItem direction="up" delay={0.9}>
                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="Enter the subject"
                    />
                  </div>
                </AnimatedItem>

                <AnimatedItem direction="up" delay={1.0}>
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>
                </AnimatedItem>

                <AnimatedItem direction="up" delay={1.1}>
                  <button type="submit" className="btn btn-primary btn-full">
                    Send Message
                  </button>
                </AnimatedItem>
              </form>
            </AnimatedItem>
          </AnimatedSection>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Contact;
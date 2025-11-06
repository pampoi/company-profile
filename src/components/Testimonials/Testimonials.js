import React, { useState } from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import AnimatedSection from '../AnimatedSection';
import AnimatedItem from '../AnimatedItem';
import './Testimonials.css';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Jennifer Smith',
      company: 'TechCorp Inc.',
      position: 'Marketing Director',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      content: 'Working with this team has been transformative for our business. Their innovative solutions helped us increase our online engagement by 150%.',
      rating: 5
    },
    {
      name: 'Robert Johnson',
      company: 'StartUpXYZ',
      position: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      content: 'The level of professionalism and expertise is outstanding. They delivered our project ahead of schedule and exceeded all expectations.',
      rating: 5
    },
    {
      name: 'Maria Garcia',
      company: 'Global Solutions',
      position: 'Product Manager',
      image: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      content: 'Outstanding service and incredible attention to detail. The team understood our vision perfectly and brought it to life beautifully.',
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <AnimatedSection className="testimonials-header" direction="up">
          <AnimatedItem direction="up" delay={0.1}>
            <h2 className="section-title">What Our Clients Say</h2>
          </AnimatedItem>
          
          <AnimatedItem direction="up" delay={0.2}>
            <p className="section-subtitle">
              Don't just take our word for it. Here's what our clients have to say about working with us.
            </p>
          </AnimatedItem>
        </AnimatedSection>

        <AnimatedSection className="testimonials-content" direction="scale">
          <AnimatedItem direction="scale" delay={0.3}>
            <div className="testimonial-card">
              <FaQuoteLeft className="quote-icon" />
              
              <div className="testimonial-text">
                <p>"{testimonials[currentTestimonial].content}"</p>
              </div>

              <div className="rating">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <FaStar key={i} className="star" />
                ))}
              </div>

              <div className="client-info">
                <img 
                  src={testimonials[currentTestimonial].image} 
                  alt={testimonials[currentTestimonial].name}
                  className="client-image"
                />
                <div className="client-details">
                  <h4>{testimonials[currentTestimonial].name}</h4>
                  <p>{testimonials[currentTestimonial].position}</p>
                  <p className="company">{testimonials[currentTestimonial].company}</p>
                </div>
              </div>
            </div>
          </AnimatedItem>

          <AnimatedItem direction="up" delay={0.5}>
            <div className="testimonial-nav">
              <button onClick={prevTestimonial} className="nav-btn">
                ←
              </button>
              <div className="testimonial-dots">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                    onClick={() => setCurrentTestimonial(index)}
                  />
                ))}
              </div>
              <button onClick={nextTestimonial} className="nav-btn">
                →
              </button>
            </div>
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Testimonials;
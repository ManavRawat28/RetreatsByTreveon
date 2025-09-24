// TestimonialCarousel.jsx
import React from 'react';
import './TestimonialGrid.css';

const TestimonialGrid = () => {
  const testimonials = [
    // Your original testimonial data...
    { id: 1, image: "...", name: "Sarah Johnson", role: "CEO, TechSolutions Inc.", text: "..." },
    { id: 2, image: "...", name: "Michael Chen", role: "Marketing Director", text: "..." },
    { id: 3, image: "...", name: "Emma Rodriguez", role: "Product Manager", text: "..." },
    { id: 4, image: "...", name: "David Wilson", role: "Founder, Startup Ventures", text: "..." },
    { id: 5, image: "...", name: "Lisa Thompson", role: "Operations Director", text: "..." },
    { id: 6, image: "...", name: "Robert Martinez", role: "CTO, Digital First", text: "..." }
  ];

  // Duplicate the testimonials for a seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="testimonial-carousel-container">
      <div className="testimonial-track">
        {duplicatedTestimonials.map((testimonial, index) => (
          <div key={index} className="testimonial-card">
            {/* Your card content remains the same */}
            <div className="testimonial-content">
              <div className="profile-image-container">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="profile-image"
                />
              </div>
              <div className="testimonial-text">
                <p>"{testimonial.text}"</p>
              </div>
              <div className="testimonial-author">
                <h3>{testimonial.name}</h3>
                <p>{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialGrid;
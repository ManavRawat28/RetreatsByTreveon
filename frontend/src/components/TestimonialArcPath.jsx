import React from 'react';
import './TestimonialFlowerMarquee.css';

const testimonials = [
    { id: 1, image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80", name: "Sarah Johnson", text: "Transformed our business." },
    { id: 2, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80", name: "Michael Chen", text: "A game-changer for our strategy." },
    { id: 3, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit&crop&w=100&q=80", name: "Emma Rodriguez", text: "Unmatched professionalism." },
    { id: 4, image: "https://images.unsplash.com/photo-1472099645785-5658abfHx8fA%3D%3D&auto=format&fit&crop&w=100&q=80", name: "David Wilson", text: "They truly understand our vision." },
    { id: 5, image: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit&crop&w=100&q=80", name: "Lisa Thompson", text: "Outstanding service from start to finish." },
    { id: 6, image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit&crop&w=100&q=80", name: "Robert Martinez", text: "Results speak for themselves." },
];

const TestimonialFlowerMarquee = () => {
  // Duplicate the array for a seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="marquee-container">
      <div className="testimonial-track">
        {duplicatedTestimonials.map((testimonial, index) => (
          <div
            key={index}
            className="testimonial-card-flower"
            // This delay staggers the start of each card's tilt animation
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <img src={testimonial.image} alt={testimonial.name} />
            <p><strong>{testimonial.name}</strong></p>
            <p className="testimonial-text-flower">"{testimonial.text}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialFlowerMarquee;
"use client"; // If using Next.js App Router

import React from 'react';
import FeedbackCard from './FeedbackCard'; // Adjust path if needed

const feedbackData = [
  {
    avatar: "/avatars/mahendra.png", // Replace with actual paths
    name: "Mahendra Pratap Singh",
    designation: "Retired Bank Manager (Lucknow)",
    rating: 5,
    comment: "Our group of five friends travelled to Pattaya and Bangkok—proof that adventure has no age! Traveon handled every detail with care: smooth transfers, clean and central hotels, and thoughtfully paced days. It was joyful, comfortable, and truly memorable."
  },
  {
    avatar: "/avatars/rahul.png",
    name: "Rahul Mehta",
    designation: "Travel Blogger, Wanderlust Weekly",
    rating: 5,
    comment: "The community tour through Oman opened our eyes to authentic Arabia. Every interaction felt genuine, and the local connections we made were priceless."
  },
  {
    avatar: "/avatars/priya.png",
    name: "Priya Sharma",
    designation: "Marketing Director, Tech Startup",
    rating: 5,
    comment: "The wellness retreat in Rishikesh completely transformed my perspective on work-life balance. The yoga sessions at sunrise and sound healing were exactly what my soul needed."
  },
  {
    avatar: "/avatars/another_person.png", // Example for more data
    name: "Ananya Kapoor",
    designation: "Software Engineer",
    rating: 4,
    comment: "The corporate offsite was incredibly well-organized. The activities fostered great team bonding and the serene environment was perfect for strategic planning. Highly recommend for team building."
  },
  {
    avatar: "/avatars/john_doe.png",
    name: "John Doe",
    designation: "CEO, Global Corp",
    rating: 5,
    comment: "Our MICE event was flawlessly executed. From venue selection to logistics, Traveon exceeded all expectations. Our international delegates were thoroughly impressed."
  },
  // Add more feedback items here to make the scroll seamless
  {
    avatar: "/avatars/mahendra.png",
    name: "Mahendra Pratap Singh",
    designation: "Retired Bank Manager (Lucknow)",
    rating: 5,
    comment: "Our group of five friends travelled to Pattaya and Bangkok—proof that adventure has no age! Traveon handled every detail with care: smooth transfers, clean and central hotels, and thoughtfully paced days. It was joyful, comfortable, and truly memorable."
  },
  {
    avatar: "/avatars/rahul.png",
    name: "Rahul Mehta",
    designation: "Travel Blogger, Wanderlust Weekly",
    rating: 5,
    comment: "The community tour through Oman opened our eyes to authentic Arabia. Every interaction felt genuine, and the local connections we made were priceless."
  },
  {
    avatar: "/avatars/priya.png",
    name: "Priya Sharma",
    designation: "Marketing Director, Tech Startup",
    rating: 5,
    comment: "The wellness retreat in Rishikesh completely transformed my perspective on work-life balance. The yoga sessions at sunrise and sound healing were exactly what my soul needed."
  },
  {
    avatar: "/avatars/ananya_kapoor.png",
    name: "Ananya Kapoor",
    designation: "Software Engineer",
    rating: 4,
    comment: "The corporate offsite was incredibly well-organized. The activities fostered great team bonding and the serene environment was perfect for strategic planning. Highly recommend for team building."
  },
];

const FeedbackCarousel = () => {
  // To create a seamless loop, we'll duplicate the feedback data
  // This is a common trick for "infinite" marquee-style scrolling with CSS
  const duplicatedFeedback = [...feedbackData, ...feedbackData];

  return (
    <div className="relative overflow-hidden w-full py-12 z-40"> {/* parent div transparent, has z-index */}
      {/* Background and parent div transparent, has z-index */}
      {/* The main container for the scrolling cards */}
      <div className="relative flex whitespace-nowrap animate-scrollLtr">
        {duplicatedFeedback.map((feedback, index) => (
          <FeedbackCard key={index} feedback={feedback} />
        ))}
      </div>

      {/* Tailwind CSS for the animation */}
      <style jsx>{`
        @keyframes scrollLtr {
          0% {
            transform: translateX(-50%); /* Start halfway through duplicated content */
          }
          100% {
            transform: translateX(0%); /* End at the beginning of duplicated content */
          }
        }

        .animate-scrollLtr {
          animation: scrollLtr 60s linear infinite; /* Adjust duration as needed */
        }
      `}</style>
    </div>
  );
};

export default FeedbackCarousel;
import React, { useState, useEffect } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

const ExperienceCard = () => {
  const experiences = [
    {
      title: "Wellness Retreats",
      description: "Rejuvenate your mind, body, and spirit with curated wellness experiences",
      images: [
        "/experience/wellness-retreats/3.jpg",
        "/experience/wellness-retreats/12.jpg",
        "/experience/wellness-retreats/13.jpg",
        "/experience/wellness-retreats/14retreats.jpg"
      ]
    },
    {
      title: "Corporate Retreats", 
      description: "Build stronger teams and drive innovation through transformative offsites",
      images: [
        "/experience/corporate-retreats/6.jpg",
        "/experience/corporate-retreats/7.jpg",
        "/experience/corporate-retreats/9.jpg",
        "/experience/corporate-retreats/10.jpg"
      ]
    },
    {
      title: "Community Tours",
      description: "Connect with local cultures and communities through meaningful travel",
      images: [
        "/experience/community-tours/19.jpg",
        "/experience/community-tours/28.jpg",
        "/experience/community-tours/29.jpg",
        "/experience/community-tours/32.jpg"
      ]
    },
    {
      title: "MICE Tours",
      description: "Elevate business events with luxury venues and seamless logistics",
      images: [
        "/experience/mice-tours/1.jpg",
        "/experience/mice-tours/2.jpg",
        "/experience/mice-tours/3.jpg",
        "/experience/mice-tours/4.jpg"
      ]
    }
  ]

  return (
    <div className="relative min-h-screen bg-transparent z-50 py-20">
      <div className="absolute inset-0 backdrop-blur-sm z-40"></div>
      <div className="relative z-50 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {experiences.map((experience, index) => (
            <ExperienceWindow key={index} experience={experience} />
          ))}
        </div>
      </div>
    </div>
  )
}

const ExperienceWindow = ({ experience }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % experience.images.length
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [experience.images.length])

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex + 1) % experience.images.length
    )
  }

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex - 1 + experience.images.length) % experience.images.length
    )
  }

  return (
    <div className="relative group cursor-pointer overflow-hidden rounded-xl shadow-2xl h-96 w-full">
      <div className="relative h-full w-full overflow-hidden">
        {experience.images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`${experience.title} ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${
              index === currentImageIndex
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-105'
            }`}
          />
        ))}
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        
        {/* This container positions BOTH title and description to the bottom-left */}
        <div className="absolute bottom-0 left-0 p-4 text-white z-10">
          <div className="max-w-[90%]">
            <h3 className="text-[28px] font-bold mb-2 leading-tight tracking-tight">
              {experience.title}
            </h3>
            <p className="text-white/90 text-[15px] leading-[1.3] tracking-wide">
              {experience.description}
            </p>
          </div>
        </div>
        
        <div className="absolute bottom-6 right-6 z-20">
          <button className="bg-white/20 backdrop-blur-sm rounded-full p-3 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300 delay-200 hover:bg-white/30 hover:scale-110">
            <ArrowRight size={20} className="text-white" />
          </button>
        </div>

        <button 
          onClick={(e) => {
            e.stopPropagation()
            prevImage()
          }}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/30 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 hover:bg-black/50"
        >
          <ChevronLeft size={20} className="text-white" />
        </button>
        
        <button 
          onClick={(e) => {
            e.stopPropagation()
            nextImage()
          }}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/30 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 hover:bg-black/50"
        >
          <ChevronRight size={20} className="text-white" />
        </button>

        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex space-x-1 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {experience.images.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation()
                setCurrentImageIndex(index)
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex
                  ? 'bg-white scale-125'
                  : 'bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        <div className="absolute inset-0 border border-white/30 group-hover:border-white/50 transition-all duration-300 rounded-xl pointer-events-none"></div>
      </div>
    </div>
  )
}

export default ExperienceCard
"use client";

import { useState, useRef, useEffect } from "react";
import React from "react";
import Cloud from "/CloudSet.png";
import { MoveRight } from "lucide-react"; // Added the icon import

const HomePage = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const iframeRef = useRef(null);

  const videoSrc =
    "https://www.youtube.com/embed/2IIWjCN-LZs?autoplay=1&mute=1&loop=1&playlist=2IIWjCN-LZs&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playsinline=1";

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const handleLoad = () => {
      setVideoLoaded(true);
    };

    iframe.addEventListener("load", handleLoad);
    const loadTimeout = setTimeout(() => {
      setVideoLoaded(true);
    }, 2500);

    return () => {
      iframe.removeEventListener("load", handleLoad);
      clearTimeout(loadTimeout);
    };
  }, []);

  return (
    <div>
    <section className=" sticky top-0 z-10  h-screen w-full overflow-hidden bg-black">
      {/* Video Background */}
      <div className="absolute inset-0 h-full w-full">
        <iframe
          ref={iframeRef}
          src={videoSrc}
          title="Background Video"
          allow="autoplay; encrypted-media"
          className={`absolute h-full w-full transition-opacity duration-1000 ${
            videoLoaded ? "opacity-100" : "opacity-0"
          }`}
          style={{
            border: "none",
            top: "50%",
            left: "50%",
            width: "100vw",
            height: "56.25vw",
            minHeight: "100vh",
            minWidth: "177.78vh",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-4 bg-black/50 p-4 mx-auto">
        {/* Badge with Gradient Border */}
        <div className="inline-block rounded-full bg-gradient-to-r from-[#35F1F1] via-[#94F81A] to-[#00FF3C] p-[2px] shadow-[0px_0px_25px_-5px_rgba(21,219,68,0.5)]">
          <span
            className="block rounded-full bg-[linear-gradient(90deg,#00282A_0%,#033520_100%)] px-6 py-3 text-center font-archivo text-[18px] font-medium leading-[24px] text-white"
          >
            🌿 Transforming experience since 2020
          </span>
        </div>

        {/* Main Heading */}
        <div className="text-center">
          <h1 className="max-w-4xl text-center text-4xl font-bold text-white sm:text-5xl md:text-6xl lg:text-7xl leading-tight">
            Retreats that Renew, <br /> Teams that Thrive <br />
          </h1>
          <h3 className="text-white">
            Immersive wellness, inspiring corporate offsites, community journeys,{" "}
            <br /> and MICE experiences—crafted by Retreats by Traveon.
          </h3>
        </div>
        <div
          className=" flex justify-between w-[212px] h-[44px] rounded-full px-[20px] py-[10px] 
             text-white font-semibold text-center transition-opacity
             bg-[linear-gradient(91.87deg,#00C5C5_0%,#009F26_100%)] 
             shadow-[0px_0px_25px_-5px_rgba(21,219,68,0.5)]
             hover:opacity-90
"
        > 
          <span className="text-white">
          Explore Retreats
          </span>
          <MoveRight />
        </div>
        
      </div>
    </section>
    
     <section className="cloud relative z-20  min-h-screen">
  
   <div>
    <img src={Cloud} alt="cloudimage" />
   </div>
   


  </section>
    </div>
  );
};

export default HomePage;
import React, { useState, useEffect } from "react";
import BookingForm from "./BookingForm";

import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";
import img5 from "../assets/img5.png";

const Hero = () => {
  const images = [img1, img2, img3, img4, img5];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative w-full h-[75vh] sm:h-[80vh] md:h-[90vh] lg:h-screen overflow-hidden">
      {/* Background Slider */}
      <div className="absolute inset-0">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Slide ${index}`}
            className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 h-full flex flex-col justify-center">
        <div className="text-center md:text-left text-white space-y-3 sm:space-y-5 md:space-y-6">
          <h1 className="text-xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-snug">
            Choose the Ride That Fits You
          </h1>
          <p className="text-xs sm:text-sm md:text-lg lg:text-xl max-w-lg sm:max-w-xl mx-auto md:mx-0">
            From students to families, find the perfect vehicle for your journey.
          </p>
        </div>

        {/* Booking Form */}
        <div className="mt-4 sm:mt-6 flex justify-center md:justify-start">
          <div className="w-full sm:w-4/5 md:w-2/3 lg:w-1/2 xl:w-2/5">
            <BookingForm />
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-3 sm:bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all ${
              index === current ? "bg-white sm:w-5" : "bg-gray-400"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Hero;

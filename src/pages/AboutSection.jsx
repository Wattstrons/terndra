import React from 'react';
import { Check } from 'lucide-react';
import abo from "../assets/abo.png"; // import your image

const AboutSection = () => {
  const features = [
    "Transparent pricing",
    "Wide range of vehicles",
    "Safe, reliable, and comfortable journeys"
  ];

  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="max-w-[1304px] mx-auto px-4">
        <div className="bg-[#F8F8F8] rounded-[24px] sm:rounded-[36px] p-6 flex flex-col md:flex-row items-center gap-8">
          
          {/* Image */}
          <div className="w-full md:w-[459px] md:h-[468px] rounded-xl overflow-hidden flex-shrink-0">
            <img
              src={abo}
              alt="About Us"
              className="w-full h-auto md:h-full object-cover rounded-xl"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-6 w-full md:max-w-[765px] text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-medium text-gray-800 leading-snug sm:leading-[48px]">
              Your Travel Companion
            </h2>

            <div className="space-y-6 sm:space-y-8">
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                We're on a mission to make travel simpler, smarter, and more affordable for everyone.
                Our platform connects travelers with reliable vehicles and trusted drivers, ensuring
                every journey is safe, transparent, and stress-free.
              </p>

              <div className="space-y-4 sm:space-y-6">
                {/* Features List */}
                <div className="space-y-2">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 justify-center md:justify-start">
                      <Check className="w-4 h-4 text-gray-600" />
                      <span className="text-sm sm:text-base font-medium text-gray-600">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button className="bg-[#3582E6] text-white px-5 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors">
                  Know More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

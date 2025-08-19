import React from 'react';
import { MapPin, Car, Check } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      icon: <MapPin className="w-12 h-12 text-[#1F4571]" />,
      title: "Plan Your Trip",
      description: "Fill in your travel details and see transparent fares instantly.",
      bgColor: "#A4D4FF"
    },
    {
      id: 2,
      icon: <Car className="w-12 h-12 text-[#1F4571]" />,
      title: "Choose Your Ride",
      description: "Pick the vehicle that suits your style and add custom extras.",
      bgColor: "#A4D4FF"
    },
    {
      id: 3,
      icon: <Check className="w-12 h-12 text-[#1F4571]" />,
      title: "Confirm & Go",
      description: "Pay a small advance, get driver details, and you're ready to travel.",
      bgColor: "#A4D4FF"
    }
  ];

  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-[1304px] mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-[32px] font-medium text-gray-800 mb-2">
            From Plan to Travel
          </h2>
          <p className="text-base text-gray-600">
            Book a ride in minutes with our 3-step process.
          </p>
        </div>

        {/* Steps */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 md:gap-20 lg:gap-44">
          {steps.map((step) => (
            <div key={step.id} className="flex flex-col items-center text-center max-w-[316px]">
              {/* Icon Container */}
              <div className="w-[92px] h-[92px] rounded-full flex items-center justify-center mb-4 relative">
                <div 
                  className="w-full h-full rounded-full flex items-center justify-center"
                  style={{ backgroundColor: step.bgColor }}
                >
                  <div className="w-20 h-20 border-4 border-[#1F4571] rounded-full flex items-center justify-center">
                    {step.icon}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-1">
                <h3 className="text-xl font-medium text-gray-800">
                  {step.title}
                </h3>
                <p className="text-base text-gray-600 leading-6">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

import React from "react";

// Import local car images
import car1 from "../assets/car1.png";
import car2 from "../assets/car2.png";
import car3 from "../assets/car3.png";
import car4 from "../assets/car4.png";

const VehicleCategories = () => {
  const categories = [
    { id: 1, image: car1, title: "Sedans", description: "Best for couples or small families. Comfortable and budget-friendly." },
    { id: 2, image: car2, title: "SUVs", description: "Perfect for group trips with extra space." },
    { id: 3, image: car3, title: "Travellers & Minivans", description: "Spacious seating for large families, friends, or corporate trips." },
    { id: 4, image: car4, title: "Tourist Buses", description: "Spacious and comfortable rides for large groups and long journeys." },
  ];

  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-[1304px] mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-[28px] sm:text-[32px] font-medium text-black mb-2">
            Find the Perfect Ride for Every Journey
          </h2>
          <p className="text-sm sm:text-base text-black max-w-[1023px] mx-auto">
            From cozy sedans to spacious Travellers, choose a vehicle that fits
            your trip and style — with extra features to make it truly yours.
          </p>
        </div>

        {/* Vehicle Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="relative rounded-xl overflow-hidden group cursor-pointer h-[240px] sm:h-[280px] lg:h-[300px]"
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(51, 51, 51, 0.1) 0%, rgba(7, 7, 7, 0.6) 100%), url('${cat.image}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-lg sm:text-xl font-semibold mb-1">{cat.title}</h3>
                <p className="text-sm sm:text-base">{cat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VehicleCategories;

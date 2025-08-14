import React, { useState, useEffect } from "react";
import bus1 from "../assets/bus1.png";
import bus2 from "../assets/bus2.png";
// import bus3 from "../assets/bus3.png";
// import bus4 from "../assets/bus4.png";

export default function HomePage() {
  const images = [bus1, bus2, ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <img
        src={images[currentIndex]}
        alt="Background"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
      />
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      <div className="relative z-10 flex items-center justify-end pr-40 h-full">
        <div className="bg-white rounded-2xl p-6 shadow-lg w-96">
          <h2 className="text-2xl font-bold mb-4">Book Your Adventure</h2>
          <input
            type="text"
            placeholder="Pickup Location"
            className="w-full border rounded px-3 py-2 mb-2"
          />
          <input
            type="text"
            placeholder="Drop Location"
            className="w-full border rounded px-3 py-2 mb-2"
          />
          <div className="flex space-x-2 mb-2">
            <input type="date" className="flex-1 border rounded px-3 py-2" />
            <input type="time" className="flex-1 border rounded px-3 py-2" />
          </div>
          <input
            type="number"
            placeholder="No of Passengers"
            className="w-full border rounded px-3 py-2 mb-2"
          />
          <div className="flex space-x-2 mb-4">
            <label>
              <input type="radio" name="trip" /> Single
            </label>
            <label>
              <input type="radio" name="trip" defaultChecked /> Round
            </label>
          </div>
          <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
            Search and Book Trip
          </button>
        </div>
      </div>
    </div>
  );
}

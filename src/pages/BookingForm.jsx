import React, { useState } from "react";
import { MapPin, Calendar, Users, ChevronDown } from "lucide-react";

const BookingForm = () => {
  const [tripType, setTripType] = useState("single");
  const [formData, setFormData] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    pickupLocation: "",
    dropLocation: "",
    passengers: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 max-w-md w-full shadow-md">
      {/* Form Header */}
      <div className="text-center pb-3">
        <h3 className="text-base sm:text-lg font-semibold text-black">
          Your Trip, Our Responsibility
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Destination */}
        <div>
          <label className="block text-sm text-gray-800 mb-1">
            Enter Travel Destination
          </label>
          <div className="relative bg-[#F8F8F8] rounded-lg p-2.5">
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-gray-500" />
              <input
                type="text"
                placeholder="Your Destination"
                className="bg-transparent flex-1 text-sm text-gray-600 placeholder-gray-400 outline-none"
                value={formData.destination}
                onChange={(e) =>
                  setFormData({ ...formData, destination: e.target.value })
                }
              />
            </div>
          </div>
        </div>

        {/* Date Range */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label className="block text-sm text-gray-800 mb-1">
              Start Date
            </label>
            <div className="bg-[#F8F8F8] rounded-lg p-2 flex items-center gap-2">
              <Calendar size={18} className="text-gray-400" />
              <input
                type="date"
                className="bg-transparent text-sm text-gray-600 outline-none w-full"
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
              />
            </div>
          </div>
          <div className="flex-1">
            <label className="block text-sm text-gray-800 mb-1">End Date</label>
            <div className="bg-[#F8F8F8] rounded-lg p-2 flex items-center gap-2">
              <Calendar size={18} className="text-gray-400" />
              <input
                type="date"
                className="bg-transparent text-sm text-gray-600 outline-none w-full"
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
              />
            </div>
          </div>
        </div>

        {/* Pickup & Drop */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label className="block text-sm text-gray-800 mb-1">
              Pickup Location
            </label>
            <input
              type="text"
              placeholder="Pickup Point"
              className="bg-[#F8F8F8] w-full rounded-lg p-2 text-sm text-gray-600 placeholder-gray-400 outline-none"
              value={formData.pickupLocation}
              onChange={(e) =>
                setFormData({ ...formData, pickupLocation: e.target.value })
              }
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm text-gray-800 mb-1">
              Drop Location
            </label>
            <input
              type="text"
              placeholder="Drop-off Point"
              className="bg-[#F8F8F8] w-full rounded-lg p-2 text-sm text-gray-600 placeholder-gray-400 outline-none"
              value={formData.dropLocation}
              onChange={(e) =>
                setFormData({ ...formData, dropLocation: e.target.value })
              }
            />
          </div>
        </div>

        {/* Trip Type */}
        <div>
          <label className="block text-sm text-gray-800 mb-1">Trip Type</label>
          <div className="bg-[#F8F8F8] rounded-lg flex overflow-hidden">
            <button
              type="button"
              onClick={() => setTripType("single")}
              className={`flex-1 py-2 text-sm font-medium ${
                tripType === "single"
                  ? "bg-[#3582E6] text-white"
                  : "text-gray-600"
              }`}
            >
              Single Trip
            </button>
            <button
              type="button"
              onClick={() => setTripType("round")}
              className={`flex-1 py-2 text-sm font-medium ${
                tripType === "round"
                  ? "bg-[#3582E6] text-white"
                  : "text-gray-600"
              }`}
            >
              Round Trip
            </button>
          </div>
        </div>

        {/* Passengers */}
        <div>
          <label className="block text-sm text-gray-800 mb-1">
            Number of Passengers
          </label>
          <div className="relative bg-[#F8F8F8] rounded-lg p-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users size={18} className="text-gray-500" />
              <select
                className="bg-transparent text-sm text-gray-600 outline-none cursor-pointer"
                value={formData.passengers}
                onChange={(e) =>
                  setFormData({ ...formData, passengers: e.target.value })
                }
              >
                <option value="">Select</option>
                <option value="1">1 Passenger</option>
                <option value="2">2 Passengers</option>
                <option value="3">3 Passengers</option>
                <option value="4">4 Passengers</option>
                <option value="5">5+ Passengers</option>
              </select>
            </div>
            <ChevronDown size={18} className="text-gray-700" />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-[#0566E5] text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-700 transition"
        >
          Start Trip
        </button>
      </form>
    </div>
  );
};

export default BookingForm;

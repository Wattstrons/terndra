import React from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      rating: 5,
      text: "Booking was so simple, and the driver was professional. Our family trip to Munnar was super comfortable!",
      author: "Ananya R., Bangalore"
    },
    {
      id: 2,
      rating: 5,
      text: "Loved the transparency in pricing. No hidden charges, and the vehicle was exactly as shown while booking",
      author: "Rahul S., Chennai"
    },
    {
      id: 3,
      rating: 5,
      text: "We customized our van with music and lighting — it felt like a party on wheels! Great experience.",
      author: "Priya M., Coimbatore"
    }
  ];

  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-[1304px] mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-[28px] sm:text-[32px] font-medium text-black mb-2">
            What Our Travelers Say
          </h2>
          <p className="text-base text-black">
            Hear from people who've made their trips with us.
          </p>
        </div>

        {/* Testimonials Container */}
        <div className="relative">
          {/* Background */}
          <div className="absolute inset-0 max-w-[1090px] mx-auto bg-[#F8F8F8] rounded-xl top-[70px] h-[460px] hidden md:block" />

          {/* Testimonials Grid */}
          <div className="relative z-10 pt-[60px] md:pt-[140px] pb-[42px]">
            <div className="flex flex-col md:flex-row justify-center gap-6 md:gap-[43px] mb-[42px]">
              {testimonials.map((testimonial) => (
                <div 
                  key={testimonial.id} 
                  className="bg-white border border-gray-200 rounded-xl p-6 w-full md:w-[406px] min-h-[211px] shadow-sm"
                >
                  <div className="space-y-6">
                    <div className="space-y-4">
                      {/* Stars */}
                      <div className="flex gap-1">
                        {[...Array(testimonial.rating)].map((_, index) => (
                          <Star key={index} className="w-5 h-4 fill-[#FBB040] text-[#FBB040]" />
                        ))}
                      </div>
                      
                      {/* Testimonial Text */}
                      <p className="text-base text-gray-600 leading-[28px]">
                        {testimonial.text}
                      </p>
                    </div>

                    {/* Author */}
                    <p className="text-base font-medium text-gray-800">
                      {testimonial.author}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex justify-center">
              <div className="flex items-center bg-white rounded-xl shadow-md">
                <button className="p-3 sm:p-4 text-[#96B0B8] hover:text-gray-800 transition-colors">
                  <ChevronLeft size={18} />
                </button>
                <button className="p-3 sm:p-4 bg-[#0566E5] text-white rounded-xl hover:bg-blue-700 transition-colors">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

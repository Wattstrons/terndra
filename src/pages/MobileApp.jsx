import React from "react";
import app from "../assets/app.png"; 
import earn from "../assets/ear.png"; 

const MobileApp = () => {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="max-w-[20000px]  mx-auto p-0 flex flex-col items-center space-y-10">
        <img
          src={app}
          alt="Mobile App"
          className="w-full max-w-[90%] sm:max-w-[80%] md:max-w-[70%] lg:max-w-[60%] xl:max-w-[50%] rounded-xl shadow-lg"
        />
        <img
          src={earn}
          alt="Earn"
          className="w-full max-w-[90%] sm:max-w-[80%] md:max-w-[70%] lg:max-w-[60%] xl:max-w-[50%] rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
};

export default MobileApp;

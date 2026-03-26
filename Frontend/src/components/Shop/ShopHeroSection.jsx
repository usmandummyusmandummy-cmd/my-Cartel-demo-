import React from 'react';
import ShopHeroImg from "../../assets/images/ShopHero.png";

const ShopHeroSection = () => {
  return (
    <div className="w-full h-96 sm:h-[350px] md:h-[400px] lg:h-96 relative overflow-hidden">
      <div className="absolute inset-0">
        <img 
          className="w-full h-full object-cover"
          src={ShopHeroImg}
          alt="Shop Hero"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/90 via-neutral-900/75 to-neutral-900" />
      </div>
      <div className="relative w-full h-full flex items-center justify-center px-4 sm:px-6 md:px-8">
        <div className="w-full max-w-2xl md:max-w-3xl lg:max-w-4xl text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 sm:w-20 h-[2px] bg-[#C9A96E]"></div>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium font-['Playfair_Display'] leading-tight mb-6">
            <span className="text-white">Cartel&apos;s </span>
            <span className="text-orange-300">Range</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/60 leading-8 max-w-lg mx-auto">
            Premium craft mixers and spirits for the perfect pour, every time.
          </p>
        </div>
      </div>
    </div>





  );
};

export default ShopHeroSection;
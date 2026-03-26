import React from "react";
import mangroveBlack from "../assets/images/mangroveBlack.png";
import mangroveBg from "../assets/images/mangroveBg.png";
import circle from "../assets/images/circle.png";

const FeaturedProduct = () => {
  return (
    <section className="relative w-full bg-stone-950 overflow-hidden py-16 lg:py-24">

      {/* background image */}
      <img
        src={mangroveBg}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">

        {/* LEFT PRODUCT IMAGE */}
        <div className="flex justify-center relative">

          {/* circle border */}
          <img
            src={circle}
            alt="circle border"
            className="absolute w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] rounded-full"
          />

          <img
            src={mangroveBlack}
            alt="Mangrove Black Espresso Martini"
            className="relative w-[220px] sm:w-[260px] lg:w-[300px]"
          />

        </div>

        {/* RIGHT TEXT CONTENT */}
        <div className="text-center lg:text-left">

          <p className="text-[#C9A96E] text-xs uppercase tracking-[3px] mb-4">
            Featured Product
          </p>

          <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl leading-tight mb-6">
            <span className="text-white">
              Meet the Masterpiece:
            </span>
            <br />
            <span className="text-[#C9A96E]">
              Mangrove Black.
            </span>
          </h2>

          <p className="text-white/50 max-w-[480px] mx-auto lg:mx-0 mb-8">
            Our signature Espresso Martini Base. Rich, bold, and perfectly
            balanced. Just shake with ice and serve.
          </p>

          {/* PRODUCT INFO */}
          <div className="border-y border-white/10 py-6 flex flex-col sm:flex-row justify-between gap-6 mb-8 text-center">

            <div>
              <p className="text-[#C9A96E] text-xs tracking-widest">TYPE</p>
              <p className="text-white font-['Playfair_Display'] text-lg">
                Bold Espresso
              </p>
            </div>

            <div>
              <p className="text-[#C9A96E] text-xs tracking-widest">VOLUME</p>
              <p className="text-white font-['Playfair_Display'] text-lg">
                500ml
              </p>
            </div>

            <div>
              <p className="text-[#C9A96E] text-xs tracking-widest">PRICE</p>
              <p className="text-white font-['Playfair_Display'] text-lg">
                $49
              </p>
            </div>

          </div>

          <button className="bg-[#C9A96E] px-10 py-4 text-sm uppercase tracking-[2px] text-black font-medium">
            Buy Now
          </button>

        </div>

      </div>
    </section>
  );
};

export default FeaturedProduct
import React from "react";
import imageContainer1 from "../../assets/images/image container 1.png";
import imageContainer2 from "../../assets/images/image container 2.png";

const EventRetailSection = () => {
  return (
    <section className="w-full bg-[#C9A96E]/20 py-16 sm:py-20 px-4 sm:px-6 lg:px-24">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* CARD 1 */}
        <div className="relative h-[420px] sm:h-[458px] overflow-hidden shadow-xl">

          <img
            src={imageContainer1}
            alt="Event Experience"
            className="absolute inset-0 w-full h-full object-cover"
          />

        </div>

        {/* CARD 2 */}
        <div className="relative h-[420px] sm:h-[458px] overflow-hidden shadow-xl">

          <img
            src={imageContainer2}
            alt="Retail Collection"
            className="absolute inset-0 w-full h-full object-cover"
          />

        </div>

      </div>

    </section>
  );
};

export default EventRetailSection;
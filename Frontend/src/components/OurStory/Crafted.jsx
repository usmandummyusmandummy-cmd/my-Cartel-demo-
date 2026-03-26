import React from 'react'
import CraftedImg from '../../assets/images/Crafted.png'

const Crafted = () => {
  return (
  <>
  <div className="w-full bg-stone-950 px-4 sm:px-10 md:px-20 lg:px-36 py-12 md:py-16 lg:py-20 flex justify-center">
  
  <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">

    {/* IMAGE SECTION */}
    <div className="relative w-full max-w-sm sm:max-w-md lg:w-[384px] lg:h-[384px]">
      
      {/* Border (Figma exact on desktop) */}
      <div className="hidden lg:block absolute left-[-12.28px] top-[12.28px] w-full h-full border border-orange-300/20"></div>

      {/* Image */}
      <img
        src={CraftedImg}
        alt="Crafted"
        className="w-full h-auto lg:w-[384px] lg:h-[384px] object-cover relative"
      />
    </div>

    {/* CONTENT SECTION */}
    <div className="relative w-full max-w-xl lg:w-[534px] lg:h-[384px]">

      {/* Line */}
      <div className="w-12 h-[2px] bg-[#C9A96E] mb-6 lg:absolute lg:top-0 lg:left-[0.41px]"></div>

      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-tight lg:absolute lg:top-[33.84px] lg:left-[0.41px]">
        <span className="text-white">Crafted by </span>
        <span className="text-orange-300">Experts.</span>
      </h2>

      {/* Paragraph 1 */}
      <p className="mt-6 text-sm sm:text-base text-white/50 leading-6 lg:absolute lg:w-[534px] lg:top-[105.84px] lg:left-[0.41px]">
        Behind every Cartel&apos;s bottle and every Bar Cartel&apos;s event is a team of world-class mixologists, flavour scientists, and event architects who live and breathe the craft.
      </p>

      {/* Paragraph 2 */}
      <p className="mt-4 text-sm sm:text-base text-white/40 leading-6 lg:absolute lg:w-[534px] lg:top-[205.97px] lg:left-0">
        Our people are the heart of everything. They bring creativity, expertise, and an unwavering attention to detail that turns ordinary moments into extraordinary memories.
      </p>

      {/* STATS */}
      <div className="mt-8 border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between gap-6 text-center lg:absolute lg:top-[310.15px] lg:left-0 lg:w-[534px]">

        {/* Stat 1 */}
        <div className="flex-1">
          <div className="text-orange-300 text-2xl font-['Playfair_Display']">500+</div>
          <div className="text-white/30 text-xs tracking-wider">EVENTS CATERED</div>
        </div>

        {/* Stat 2 */}
        <div className="flex-1">
          <div className="text-orange-300 text-2xl font-['Playfair_Display']">50K+</div>
          <div className="text-white/30 text-xs tracking-wider">BOTTLES SOLD</div>
        </div>

        {/* Stat 3 */}
        <div className="flex-1">
          <div className="text-orange-300 text-2xl font-['Playfair_Display']">100%</div>
          <div className="text-white/30 text-xs tracking-wider">CRAFT QUALITY</div>
        </div>

      </div>
    </div>

  </div>
</div>
  </>
  )
}

export default Crafted
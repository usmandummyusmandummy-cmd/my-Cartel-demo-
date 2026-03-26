import React from 'react'

const OurJourney = () => {
  return (
<>
<div className="w-full bg-orange-300/20 px-4 sm:px-10 md:px-20 lg:px-72 py-12 md:py-16 lg:py-20 flex flex-col items-center gap-10 md:gap-12">

  {/* Heading */}
  <div className="relative w-full flex flex-col items-center">
    <div className="w-16 h-[2px] bg-[#C9A96E] mb-4"></div>

    <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-center font-['Playfair_Display'] leading-tight">
      <span className="text-stone-950">Our </span>
      <span className="text-orange-300">Journey.</span>
    </h2>
  </div>

  {/* Timeline */}
  <div className="relative w-full max-w-5xl">

    {/* Vertical Line */}
    <div className="hidden md:block absolute left-1/2 top-0 -translate-x-1/2 w-[1px] h-full bg-stone-950/10"></div>

    {/* Items */}
    <div className="flex flex-col gap-12 md:gap-16">

      {/* ITEM */}
      <div className="relative flex flex-col md:flex-row items-center md:items-start">
        
        {/* Left Content */}
        <div className="w-full md:w-1/2 md:pr-12 text-center md:text-right">
          <p className="text-orange-300 text-xs tracking-widest">2019</p>
          <h3 className="text-xl font-medium text-stone-950 mt-2 font-['Playfair_Display']">
            The Spark
          </h3>
          <p className="text-sm text-stone-950/40 mt-2 leading-6">
            Cartel&apos;s was born in a Melbourne garage, fueled by a love for craft cocktails and bold ideas.
          </p>
        </div>

        {/* Dot */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-2 w-3 h-3 bg-[#C9A96E] rounded-full"></div>

        {/* Right Spacer */}
        <div className="w-full md:w-1/2 md:pl-12"></div>
      </div>

      {/* ITEM */}
      <div className="relative flex flex-col md:flex-row items-center md:items-start">
        
        <div className="w-full md:w-1/2 md:pr-12"></div>

        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-2 w-3 h-3 bg-[#C9A96E] rounded-full"></div>

        <div className="w-full md:w-1/2 md:pl-12 text-center md:text-left">
          <p className="text-orange-300 text-xs tracking-widest">2020</p>
          <h3 className="text-xl font-medium text-stone-950 mt-2 font-['Playfair_Display']">
            First Event
          </h3>
          <p className="text-sm text-stone-950/40 mt-2 leading-6">
            Our debut pop-up bar at a private rooftop party put us on the map — and we never looked back.
          </p>
        </div>
      </div>

      {/* ITEM */}
      <div className="relative flex flex-col md:flex-row items-center md:items-start">
        
        <div className="w-full md:w-1/2 md:pr-12 text-center md:text-right">
          <p className="text-orange-300 text-xs tracking-widest">2022</p>
          <h3 className="text-xl font-medium text-stone-950 mt-2 font-['Playfair_Display']">
            Mangrove Black
          </h3>
          <p className="text-sm text-stone-950/40 mt-2 leading-6">
            We launched our signature Espresso Martini Base, quickly becoming our most sought-after product.
          </p>
        </div>

        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-2 w-3 h-3 bg-[#C9A96E] rounded-full"></div>

        <div className="w-full md:w-1/2 md:pl-12"></div>
      </div>

      {/* ITEM */}
      <div className="relative flex flex-col md:flex-row items-center md:items-start">
        
        <div className="w-full md:w-1/2 md:pr-12"></div>

        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-2 w-3 h-3 bg-[#C9A96E] rounded-full"></div>

        <div className="w-full md:w-1/2 md:pl-12 text-center md:text-left">
          <p className="text-orange-300 text-xs tracking-widest">2024</p>
          <h3 className="text-xl font-medium text-stone-950 mt-2 font-['Playfair_Display']">
            Going National
          </h3>
          <p className="text-sm text-stone-950/40 mt-2 leading-6">
            Bar Cartel&apos;s expanded to cater events across the country, from corporate galas to celebrity weddings.
          </p>
        </div>
      </div>

      {/* ITEM */}
      <div className="relative flex flex-col md:flex-row items-center md:items-start">
        
        <div className="w-full md:w-1/2 md:pr-12 text-center md:text-right">
          <p className="text-orange-300 text-xs tracking-widest">2026</p>
          <h3 className="text-xl font-medium text-stone-950 mt-2 font-['Playfair_Display']">
            The Future
          </h3>
          <p className="text-sm text-stone-950/40 mt-2 leading-6">
            New blends, new experiences, same uncompromising commitment to the art of the perfect pour.
          </p>
        </div>

        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-2 w-3 h-3 bg-[#C9A96E] rounded-full"></div>

        <div className="w-full md:w-1/2 md:pl-12"></div>
      </div>

    </div>
  </div>
</div>
</>
  )
}

export default OurJourney
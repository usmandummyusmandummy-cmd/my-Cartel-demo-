import OurStorySectionImg from '../../assets/images/OurStorySection.png'

const OurStorySection = () => {
  return (
    <div className="w-full bg-neutral-900 px-4 sm:px-8 md:px-16 lg:px-24 py-12 md:py-16 lg:py-20">
      
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        
        {/* LEFT CONTENT */}
        <div className="w-full lg:w-1/2">
          
          {/* Line */}
          <div className="w-10 h-[2px] bg-[#C9A96E] mb-6"></div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium leading-tight font-['Playfair_Display']">
            <span className="text-white">Born From </span>
            <span className="text-orange-300">Passion.</span>
          </h2>

          {/* Paragraphs */}
          <p className="mt-6 text-sm sm:text-base text-white/60 leading-relaxed font-['Poppins']">
            Cartel&apos;s started with a simple belief: great cocktails
            shouldn&apos;t be confined to fancy bars. We wanted to bring
            world-class mixology into people&apos;s homes and to their most
            important celebrations.
          </p>

          <p className="mt-4 text-sm sm:text-base text-white/50 leading-relaxed font-['Poppins']">
            What began as a passion project in a Melbourne garage has evolved
            into a full-scale premium brand — offering both retail craft mixer
            products and an elite event catering service that&apos;s redefining
            the bar experience.
          </p>

          <p className="mt-4 text-sm sm:text-base text-white/50 leading-relaxed font-['Poppins']">
            Today, whether we&apos;re on your bar shelf or behind the bar at your
            wedding, our mission remains the same: deliver excellence in every
            single drop.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="relative w-full max-w-md">
            
            {/* Border box */}
            <div className="absolute inset-0 border border-orange-300/20 rounded-xl"></div>

            {/* Image */}
            <img
              src={OurStorySectionImg}
              alt="Our Story"
              className="relative w-full h-auto rounded-xl object-cover"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default OurStorySection;
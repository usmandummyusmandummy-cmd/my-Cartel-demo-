import React from "react";

const CartelEventPackages = () => {
  return (
    <section
      data-layer="Section"
      className="Section w-full px-4 sm:px-6 md:px-10 lg:px-28 py-12 md:py-16 lg:py-20 bg-neutral-900 flex flex-col justify-start items-center gap-10 md:gap-12"
    >
      {/* Header */}
      <div
        data-layer="motion.div"
        className="MotionDiv w-full max-w-5xl mx-auto flex flex-col justify-start items-center gap-4 md:gap-6 text-center"
      >
        <div data-svg-wrapper data-layer="div" className="Div relative">
          <svg
            width="64"
            height="2"
            viewBox="0 0 64 2"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="63.9925" height="1.98395" fill="#C9A96E" />
          </svg>
        </div>

        <div
          data-layer="Event Packages"
          className="EventPackages text-center"
        >
          <span className="text-white text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-[42px] md:leading-[50px]">
            Event{" "}
          </span>
          <span className="text-orange-300 text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-[42px] md:leading-[50px]">
            Packages
          </span>
        </div>

        <div data-layer="p" className="P w-full flex justify-center">
          <div className="ChooseAPackageThatSuitsYourEventOrLetUs max-w-xl text-center text-white/60 text-sm md:text-base font-normal font-['Poppins'] leading-7">
            Choose a package that suits your event, or let us create a fully
            custom experience.
          </div>
        </div>
      </div>

      {/* Packages grid */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {/* The Standard */}
        <div
          data-layer="motion.div"
          className="MotionDiv w-full h-full relative outline outline-[1.2px] outline-offset-[-1.2px] outline-white/10 bg-neutral-900/40 px-5 py-6 flex flex-col"
        >
          <div
            data-layer="Frame 20"
            className="Frame20 w-full flex-1 flex flex-col gap-4"
          >
            <div
              data-layer="The Standard"
              className="TheStandard text-white text-xl md:text-2xl font-medium font-['Playfair_Display'] leading-7 md:leading-8"
            >
              The Standard
            </div>

            <div
              data-layer="Fully customized luxury bar with rare spirits and"
              className="FullyCustomizedLuxuryBarWithRareSpiritsAnd text-white/60 text-xs md:text-sm font-normal font-['Poppins'] leading-5"
            >
              Essential spirits and classic mixers.
            </div>

            <div
              data-layer="p"
              className="P w-full border-b border-white/10 my-2"
            />

            <ul
              data-layer="ul"
              className="Ul flex flex-col justify-start items-start gap-3"
            >
              {[
                "Essential spirits selection",
                "Classic cocktail mixers",
                "Professional bar setup",
                "Dedicated bartender",
                "Glassware & ice included",
                "Up to 4 hours service",
              ].map((text) => (
                <li
                  key={text}
                  data-layer="li"
                  className="Li w-full flex items-start gap-2 text-xs md:text-sm text-white/60 font-normal font-['Poppins'] leading-5"
                >
                  <span
                    data-svg-wrapper
                    data-layer="Check"
                    className="Check mt-[2px]"
                  >
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 17 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M13.9102 4.17322L6.25959 11.8238L2.78204 8.34628"
                        stroke="#C9A96E"
                        strokeWidth="1.39102"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            data-layer="button"
            className="Button mt-6 w-full h-11 md:h-12 outline outline-[1.2px] outline-offset-[-1.2px] outline-orange-300 flex items-center justify-center"
            type="button"
          >
            <span className="SelectPackage text-orange-300 text-xs md:text-sm font-medium font-['Poppins'] uppercase leading-4 tracking-widest">
              Select package
            </span>
          </button>
        </div>

        {/* The Premium */}
        <div
          data-layer="motion.div"
          className="MotionDiv w-full h-full relative bg-orange-300/5 outline outline-[1.2px] outline-offset-[-1.2px] outline-orange-300 px-5 py-6 flex flex-col"
        >
          <div
            data-layer="Frame 21"
            className="Frame21 w-full flex-1 flex flex-col gap-4"
          >
            <div
              data-layer="The Premium"
              className="ThePremium text-white text-xl md:text-2xl font-medium font-['Playfair_Display'] leading-7 md:leading-8"
            >
              The Premium
            </div>

            <div
              data-layer="Signature cocktails and top-shelf spirits."
              className="SignatureCocktailsAndTopShelfSpirits text-white/60 text-xs md:text-sm font-normal font-['Poppins'] leading-5"
            >
              Signature cocktails and top-shelf spirits.
            </div>

            <div
              data-layer="p"
              className="P w-full border-b border-white/10 my-2"
            />

            <ul
              data-layer="ul"
              className="Ul flex flex-col justify-start items-start gap-3"
            >
              {[
                "Top-shelf spirits selection",
                "Bespoke signature cocktails",
                "Custom menu design",
                "2 professional mixologists",
                "Stylish bar setup with branding",
                "Garnishes, glassware & ice",
                "Setup & breakdown included",
              ].map((text) => (
                <li
                  key={text}
                  data-layer="li"
                  className="Li w-full flex items-start gap-2 text-xs md:text-sm text-white/60 font-normal font-['Poppins'] leading-5"
                >
                  <span
                    data-svg-wrapper
                    data-layer="Check"
                    className="Check mt-[2px]"
                  >
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 17 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M13.9102 4.17322L6.25959 11.8238L2.78204 8.34628"
                        stroke="#C9A96E"
                        strokeWidth="1.39102"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            data-layer="button"
            className="Button mt-6 w-full h-11 md:h-12 bg-orange-300 flex items-center justify-center"
            type="button"
          >
            <span className="SelectPackage text-stone-950 text-xs md:text-sm font-medium font-['Poppins'] uppercase leading-4 tracking-widest">
              select package
            </span>
          </button>

          {/* Most Popular label */}
          <div className="Div absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-6 pt-0.5 flex flex-col justify-start items-start">
            <div className="Span w-full h-5 relative bg-orange-300 flex items-center justify-center">
              <div className="MostPopular text-neutral-900 text-[10px] font-normal font-['Poppins'] uppercase leading-4 tracking-wider">
                Most Popular
              </div>
            </div>
          </div>
        </div>

        {/* The VIP */}
        <div
          data-layer="motion.div"
          className="MotionDiv w-full h-full px-5 py-6 outline outline-[1.2px] outline-offset-[-1.2px] outline-white/10 flex flex-col justify-start items-start gap-4"
        >
          <div
            data-layer="Frame 20"
            className="Frame20 w-full flex flex-col justify-start items-start gap-4"
          >
            <div
              data-layer="The VIP"
              className="TheVip w-full text-white text-xl md:text-2xl font-medium font-['Playfair_Display'] leading-7 md:leading-8"
            >
              The VIP
            </div>

            <div
              data-layer="Fully customized luxury bar with rare spirits and"
              className="FullyCustomizedLuxuryBarWithRareSpiritsAnd w-full text-white/60 text-xs md:text-sm font-normal font-['Poppins'] leading-5"
            >
              Fully customized luxury bar with rare spirits and a dedicated lead
              mixologist.
            </div>

            <div
              data-layer="p"
              className="P w-full border-b border-white/10 my-2"
            />

            <ul
              data-layer="ul"
              className="Ul w-full flex flex-col justify-start items-start gap-3"
            >
              {[
                "Rare & ultra-premium spirits",
                "Fully customized cocktail menu",
                "Dedicated lead mixologist",
                "Full bartending team",
                "Designer bar installation",
                "Sommelier consultation",
                "Custom branding & glassware",
                "Dedicated event coordinator",
              ].map((text) => (
                <li
                  key={text}
                  data-layer="li"
                  className="Li w-full flex items-start gap-2 text-xs md:text-sm text-white/60 font-normal font-['Poppins'] leading-5"
                >
                  <span
                    data-svg-wrapper
                    data-layer="Check"
                    className="Check mt-[2px]"
                  >
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 17 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M13.9102 4.17322L6.25959 11.8238L2.78204 8.34628"
                        stroke="#C9A96E"
                        strokeWidth="1.39102"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            data-layer="button"
            className="Button mt-6 w-full h-11 md:h-12 outline outline-[1.2px] outline-offset-[-1.2px] outline-orange-300 flex items-center justify-center"
            type="button"
          >
            <span className="SelectPackage text-orange-300 text-xs md:text-sm font-medium font-['Poppins'] uppercase leading-4 tracking-widest">
              Select package
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CartelEventPackages;


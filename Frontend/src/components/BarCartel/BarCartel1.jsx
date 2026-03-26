import React from "react";
import barCartelHero from "../../assets/images/BarCartel.png";
import barCartelService1 from "../../assets/images/BarCartelService1.png";
import barCartelService2 from "../../assets/images/BarCartelService2.png";
import barCartelService3 from "../../assets/images/BarCartelService3.png";

const BarCartel1 = () => {
  return (
    <div
      data-layer="div"
      className="Div w-full min-h-screen flex flex-col justify-start items-stretch bg-neutral-900 text-white"
    >
      {/* HERO SECTION */}
      <section
        data-layer="section"
        className="Section w-full relative overflow-hidden h-[320px] md:h-[380px] lg:h-96"
      >
        <div
          data-layer="div"
          className="Div w-full h-full absolute inset-0"
        >
          <img
            data-layer="ImageWithFallback"
            className="Imagewithfallback w-full h-full object-cover absolute inset-0"
            src={barCartelHero}
            alt="Event bar background"
          />
          <div
            data-layer="Container"
            className="Container w-full h-full absolute inset-0 bg-gradient-to-b from-neutral-900/90 via-neutral-900/70 to-neutral-900"
          />
        </div>

        <div
          data-svg-wrapper
          data-layer="div"
          className="Div absolute left-1/2 -translate-x-1/2 top-24 md:top-28 lg:top-32"
        >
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
          data-layer="Your Event, Our Craft."
          className="YourEventOurCraft absolute inset-x-4 md:inset-x-8 top-28 md:top-32 lg:top-36 text-center"
        >
          <span className="block text-white text-3xl md:text-4xl lg:text-5xl font-medium font-['Playfair_Display'] leading-tight md:leading-[52px] lg:leading-[58px]">
            Your Event,{" "}
          </span>
          <span className="block md:inline text-orange-300 text-3xl md:text-4xl lg:text-5xl font-medium font-['Playfair_Display'] leading-tight md:leading-[52px] lg:leading-[58px]">
            Our Craft.
          </span>
        </div>

        <div
          data-layer="Bringing a bespoke bar experience to weddings, cor"
          className="BringingABespokeBarExperienceToWeddingsCor max-w-xl md:max-w-2xl mx-auto absolute inset-x-6 md:inset-x-10 top-[210px] md:top-[230px] lg:top-[260px] text-center text-white/70 text-sm md:text-base font-normal font-['Poppins'] leading-6"
        >
          Bringing a bespoke bar experience to weddings, corporate events, and
          private parties across the region.
        </div>
      </section>

      {/* OUR SERVICES */}
      <section
        data-layer="Section"
        className="Section w-full px-4 sm:px-6 md:px-10 lg:px-36 py-12 md:py-16 lg:py-20 bg-white flex flex-col justify-start items-center gap-10 md:gap-12"
      >
        {/* Section header */}
        <div
          data-layer="motion.div"
          className="MotionDiv w-full max-w-5xl mx-auto text-center space-y-4"
        >
          <div className="flex justify-center">
            <div data-svg-wrapper data-layer="div" className="Div">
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
          </div>

          <div
            data-layer="Our Services"
            className="OurServices text-center"
          >
            <span className="text-stone-950 text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-[42px] md:leading-[50px]">
              Our{" "}
            </span>
            <span className="text-orange-300 text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-[42px] md:leading-[50px]">
              Services
            </span>
          </div>

          <div data-layer="p" className="P w-full flex justify-center">
            <div className="EverythingYouNeedForAFlawlessBarExperience max-w-xl text-center text-stone-950/60 text-sm md:text-base font-normal font-['Poppins'] leading-7">
              Everything you need for a flawless bar experience — under one
              roof.
            </div>
          </div>
        </div>

        {/* Service cards */}
        <div
          data-layer="Container"
          className="Container w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {/* Card 1 */}
          <div
            data-layer="motion.div"
            className="MotionDiv w-full h-full outline outline-1 outline-offset-[-1.14px] outline-stone-950/20 overflow-hidden flex flex-col"
          >
            <div className="relative w-full h-56 overflow-hidden">
              <img
                data-layer="ImageWithFallback"
                className="Imagewithfallback w-full h-full object-cover"
                src={barCartelService1}
                alt="Full bar service"
              />
              <div className="Container absolute inset-0 opacity-60 bg-gradient-to-b from-neutral-900 to-black/0" />
              <div
                data-svg-wrapper
                data-layer="service.icon"
                className="ServiceIcon absolute right-5 top-5"
              >
                <svg
                  width="43"
                  height="43"
                  viewBox="0 0 43 43"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g opacity="0.8">
                    <path
                      d="M14.1053 38.7897H28.2106"
                      stroke="#C9A96E"
                      strokeWidth="3.52632"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12.3421 17.6317H29.9738"
                      stroke="#C9A96E"
                      strokeWidth="3.52632"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21.1579 26.4475V38.7896"
                      stroke="#C9A96E"
                      strokeWidth="3.52632"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21.1579 26.4475C23.496 26.4475 25.7384 25.5187 27.3917 23.8654C29.0449 22.2121 29.9738 19.9698 29.9738 17.6317C29.9738 14.1053 29.0922 10.579 26.4474 3.52637H15.8685C13.2237 10.579 12.3421 14.1053 12.3421 17.6317C12.3421 19.9698 13.2709 22.2121 14.9242 23.8654C16.5775 25.5187 18.8198 26.4475 21.1579 26.4475Z"
                      stroke="#C9A96E"
                      strokeWidth="3.52632"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </svg>
              </div>
            </div>

            <div className="Div w-full px-7 py-4 flex flex-col justify-center items-start gap-2.5">
              <div data-layer="h3" className="H3 w-full">
                <div className="FullBarService text-stone-950 text-xl md:text-2xl font-medium font-['Playfair_Display'] leading-7 md:leading-8">
                  Full Bar Service
                </div>
              </div>
              <p className="WeProvideTheBarTheBartendersAndThePremiu text-stone-950/60 text-sm md:text-base font-normal font-['Poppins'] leading-6">
                We provide the bar, the bartenders, and the premium menu —
                everything you need for a flawless bar experience at your event.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div
            data-layer="motion.div"
            className="MotionDiv w-full h-full outline outline-1 outline-offset-[-1.14px] outline-stone-950/20 overflow-hidden flex flex-col"
          >
            <div className="relative w-full h-56 overflow-hidden">
              <img
                data-layer="ImageWithFallback"
                className="Imagewithfallback w-full h-full object-cover"
                src={barCartelService2}
                alt="Professional mixologists"
              />
              <div className="Container absolute inset-0 opacity-60 bg-gradient-to-b from-neutral-900 to-black/0" />
              <div
                data-svg-wrapper
                data-layer="service.icon"
                className="ServiceIcon absolute right-5 top-5"
              >
                <svg
                  width="43"
                  height="43"
                  viewBox="0 0 43 43"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g opacity="0.8">
                    <path
                      d="M29.9737 37.0264C30.4414 37.0264 30.8898 36.8407 31.2205 36.51C31.5511 36.1793 31.7369 35.7309 31.7369 35.2633V25.8303C31.7369 25.0246 32.2941 24.3422 33.0187 23.9949C34.5191 23.2791 35.7185 22.0564 36.4051 20.5424C37.0917 19.0285 37.2215 17.3206 36.7715 15.7203C36.3215 14.12 35.3206 12.7301 33.9456 11.7958C32.5705 10.8616 30.9097 10.4431 29.2561 10.6143C28.5751 9.0313 27.4451 7.68263 26.0059 6.73501C24.5666 5.78738 22.8811 5.28235 21.1579 5.28235C19.4347 5.28235 17.7493 5.78738 16.31 6.73501C14.8707 7.68263 13.7407 9.0313 13.0597 10.6143C11.4069 10.4443 9.74716 10.8634 8.37312 11.7976C6.99908 12.7318 5.99898 14.1211 5.54915 15.7205C5.09932 17.32 5.22865 19.027 5.91434 20.5404C6.60002 22.0539 7.79802 23.2766 9.29713 23.9931C10.0218 24.3422 10.5789 25.0246 10.5789 25.8286V35.2633C10.5789 35.7309 10.7647 36.1793 11.0954 36.51C11.426 36.8407 11.8745 37.0264 12.3421 37.0264H29.9737Z"
                      stroke="#C9A96E"
                      strokeWidth="3.52632"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10.579 29.9738H31.737"
                      stroke="#C9A96E"
                      strokeWidth="3.52632"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </svg>
              </div>
            </div>

            <div className="Div w-full px-7 py-4 flex flex-col justify-center items-start gap-2.5">
              <div data-layer="h3" className="H3 w-full">
                <div className="ProfessionalMixologists text-stone-950 text-xl md:text-2xl font-medium font-['Playfair_Display'] leading-7 md:leading-8">
                  Professional Mixologists
                </div>
              </div>
              <p className="ExpertHandsToShakeStirAndServeYourGuests text-stone-950/60 text-sm md:text-base font-normal font-['Poppins'] leading-6">
                Expert hands to shake, stir, and serve your guests. Our team
                brings craft, precision, and personality to every pour.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div
            data-layer="motion.div"
            className="MotionDiv w-full h-full outline outline-1 outline-offset-[-1.14px] outline-stone-950/20 overflow-hidden flex flex-col"
          >
            <div className="relative w-full h-56 overflow-hidden">
              <img
                data-layer="ImageWithFallback"
                className="Imagewithfallback w-full h-full object-cover"
                src={barCartelService3}
                alt="Custom menus"
              />
              <div className="Container absolute inset-0 opacity-60 bg-gradient-to-b from-neutral-900 to-black/0" />
              <div
                data-svg-wrapper
                data-layer="service.icon"
                className="ServiceIcon absolute right-5 top-5"
              >
                <svg
                  width="43"
                  height="43"
                  viewBox="0 0 43 43"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g opacity="0.8">
                    <path
                      d="M26.4475 21.158H17.6317"
                      stroke="#C9A96E"
                      strokeWidth="3.52632"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M26.4475 14.1053H17.6317"
                      stroke="#C9A96E"
                      strokeWidth="3.52632"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M33.5 29.9737V8.81575C33.5 7.88051 33.1285 6.98358 32.4672 6.32227C31.8059 5.66095 30.909 5.28943 29.9737 5.28943H7.05261"
                      stroke="#C9A96E"
                      strokeWidth="3.52632"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M14.1053 37.0263H35.2633C36.1985 37.0263 37.0955 36.6548 37.7568 35.9935C38.4181 35.3322 38.7896 34.4353 38.7896 33.5V31.7369C38.7896 31.2692 38.6039 30.8208 38.2732 30.4901C37.9425 30.1595 37.4941 29.9737 37.0265 29.9737H19.3948C18.9272 29.9737 18.4787 30.1595 18.1481 30.4901C17.8174 30.8208 17.6317 31.2692 17.6317 31.7369V33.5C17.6317 34.4353 17.2601 35.3322 16.5988 35.9935C15.9375 36.6548 15.0406 37.0263 14.1053 37.0263ZM14.1053 37.0263C13.1701 37.0263 12.2732 36.6548 11.6119 35.9935C10.9505 35.3322 10.579 34.4353 10.579 33.5V8.81575C10.579 7.88051 10.2075 6.98358 9.54618 6.32227C8.88487 5.66095 7.98793 5.28943 7.05269 5.28943C6.11745 5.28943 5.22052 5.66095 4.5592 6.32227C3.89789 6.98358 3.52637 7.88051 3.52637 8.81575V12.3421C3.52637 12.8097 3.71213 13.2582 4.04279 13.5888C4.37344 13.9195 4.82191 14.1052 5.28953 14.1052H10.579"
                      stroke="#C9A96E"
                      strokeWidth="3.52632"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </svg>
              </div>
            </div>

            <div className="Div w-full px-7 py-4 flex flex-col justify-center items-start gap-2.5">
              <div data-layer="h3" className="H3 w-full">
                <div className="CustomMenus text-stone-950 text-xl md:text-2xl font-medium font-['Playfair_Display'] leading-7 md:leading-8">
                  Custom Menus
                </div>
              </div>
              <p className="CocktailListsDesignedSpecificallyForYourEven text-stone-950/60 text-sm md:text-base font-normal font-['Poppins'] leading-6">
                Cocktail lists designed specifically for your event theme — from
                classic elegance to bold, creative concepts that tell your
                story.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The rest of the design (packages, gallery, inquiry form, footer)
          would follow the same pattern: convert fixed widths/heights to
          max-width containers, use grid/flex with responsive cols, and
          responsive text sizes. */}
    </div>
  );
};

export default BarCartel1;


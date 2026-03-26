import React from "react";
import workInAction0 from "../../assets/images/workinaction.png";
import workInAction1 from "../../assets/images/workinaction (1).png";
import workInAction2 from "../../assets/images/workinaction (2).png";
import workInAction3 from "../../assets/images/workinaction (3).png";
import workInAction4 from "../../assets/images/workinaction (4).png";
import workInAction5 from "../../assets/images/workinaction (5).png";

const WorkInAction = () => {
  return (
    <section
      data-layer="Section"
      className="Section w-full px-4 sm:px-6 md:px-10 lg:px-28 py-12 md:py-16 lg:py-20 bg-orange-300/20 flex flex-col justify-start items-center gap-10 md:gap-12"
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
          data-layer="Our Work in Action"
          className="OurWorkInAction text-center"
        >
          <span className="text-stone-950 text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-[42px] md:leading-[50px]">
            Our Work in{" "}
          </span>
          <span className="text-orange-300 text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-[42px] md:leading-[50px]">
            Action
          </span>
        </div>

        <p className="AGlimpseOfTheEventsWeVeBroughtToLife max-w-xl text-center text-neutral-950/60 text-sm md:text-base font-normal font-['Poppins'] leading-6">
          A glimpse of the events we&apos;ve brought to life.
        </p>
      </div>

      {/* Gallery grid */}
      <div
        data-layer="Container"
        className="Container w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
      >
        {[
          {
            title: "Expert Mixologists",
            src: workInAction0,
          },
          {
            title: "Premium Bar Setups",
            src: workInAction1,
          },
          {
            title: "Signature Cocktails",
            src: workInAction2,
          },
          {
            title: "Elegant Atmosphere",
            src: workInAction3,
          },
          {
            title: "Corporate Excellence",
            src: workInAction4,
          },
          {
            title: "Unforgettable Moments",
            src: workInAction5,
          },
        ].map((item) => (
          <div
            key={item.title}
            data-layer="motion.div"
            className="MotionDiv w-full h-72 overflow-hidden relative"
          >
            <img
              data-layer="ImageWithFallback"
              className="Imagewithfallback w-full h-full object-cover"
              src={item.src}
              alt={item.title}
            />
            <div className="Div absolute inset-0 bg-gradient-to-t from-neutral-900/90 via-neutral-900/40 to-black/0" />
            <div className="P absolute left-5 right-5 bottom-6">
              <div className="text-white text-lg md:text-xl font-normal font-['Playfair_Display'] leading-7">
                {item.title}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkInAction;


import React from "react";
import bodyBottomImg from "../assets/images/bodyBottom.png";
import bodyBottom1Img from "../assets/images/bodyBottom (1).png";
import bodyBottom2Img from "../assets/images/bodyBottom (2).png";
import bodyBottom3Img from "../assets/images/bodyBottom (3).png";
import bodyBottom4Img from "../assets/images/bodyBottom (4).png";
import bodyBottom5Img from "../assets/images/bodyBottom (5).png";


const Bodybottom = () => {
  const images = [
    { alt: "Luxury bar event", src: bodyBottomImg },
    { alt: "Cocktail celebration", src: bodyBottom1Img },
    { alt: "Elegant bar setup", src: bodyBottom2Img },
    { alt: "Cheers celebration", src: bodyBottom3Img },
    { alt: "Bar counter lineup", src: bodyBottom4Img },
    { alt: "Cocktail preparation", src: bodyBottom5Img },
  ];

  return (
    <section
      data-layer="Section"
      className="Section w-full px-4 sm:px-6 md:px-10 lg:px-24 py-12 md:py-16 lg:py-20 bg-stone-950 flex flex-col justify-center items-center gap-10 md:gap-16"
    >
      {/* Header */}
      <div
        data-layer="Container"
        className="Container w-full max-w-6xl text-center relative"
      >
        <div className="flex justify-center mb-3">
          <span data-svg-wrapper data-layer="Container" className="Container">
            <svg
              width="64"
              height="2"
              viewBox="0 0 64 2"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="63.986" height="1.98938" fill="#C9A96E" />
            </svg>
          </span>
        </div>

        <div
          data-layer="Showcase"
          className="Showcase text-orange-300 text-[10.39px] font-normal font-['Poppins'] uppercase leading-4 tracking-[2.60px]"
        >
          Showcase
        </div>

        <div
          data-layer="As Seen at the Best Events."
          className="AsSeenAtTheBestEvents mt-4"
        >
          <span className="text-white text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-tight md:leading-[50px]">
            As Seen at the{" "}
          </span>
          <span className="text-orange-300 text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-tight md:leading-[50px]">
            Best Events.
          </span>
        </div>

        <div data-layer="Paragraph" className="Paragraph mt-4 flex justify-center">
          <div className="flex items-center gap-2">
            <span data-svg-wrapper data-layer="Icon" className="Icon">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_316_118)">
                  <path
                    d="M11.3218 1.33203H4.66196C2.82289 1.33203 1.33203 2.82289 1.33203 4.66196V11.3218C1.33203 13.1609 2.82289 14.6517 4.66196 14.6517H11.3218C13.1609 14.6517 14.6517 13.1609 14.6517 11.3218V4.66196C14.6517 2.82289 13.1609 1.33203 11.3218 1.33203Z"
                    stroke="#C9A96E"
                    strokeWidth="1.33197"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10.6558 7.57226C10.7379 8.12652 10.6433 8.69259 10.3852 9.18995C10.1271 9.6873 9.71881 10.0906 9.21831 10.3425C8.71781 10.5945 8.15062 10.6821 7.59741 10.5931C7.0442 10.5041 6.53315 10.2429 6.13694 9.8467C5.74073 9.4505 5.47954 8.93944 5.39053 8.38623C5.30151 7.83303 5.38919 7.26584 5.64111 6.76533C5.89302 6.26483 6.29634 5.85651 6.7937 5.59844C7.29106 5.34037 7.85713 5.2457 8.41139 5.32789C8.97676 5.41173 9.50017 5.67518 9.90432 6.07932C10.3085 6.48347 10.5719 7.00689 10.6558 7.57226Z"
                    stroke="#C9A96E"
                    strokeWidth="1.33197"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.6548 4.32886H11.6614"
                    stroke="#C9A96E"
                    strokeWidth="1.33197"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_316_118">
                    <rect width="15.9836" height="15.9836" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </span>

            <div
              data-layer="Follow us @cartels"
              className="FollowUsCartels text-center text-white/40 text-sm font-normal font-['Poppins'] leading-5"
            >
              Follow us @cartels
            </div>
          </div>
        </div>
      </div>

      {/* Responsive gallery */}
      <div
        data-layer="Container"
        className="Container w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
      >
        {images.map((img) => (
          <div
            key={img.alt}
            data-layer="Container"
            className="Container aspect-square overflow-hidden bg-black/0"
          >
            <img
              data-layer={`Image (${img.alt})`}
              className="w-full h-full object-cover"
              src={img.src}
              alt={img.alt}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Bodybottom;


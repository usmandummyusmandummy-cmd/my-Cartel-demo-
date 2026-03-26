import React from "react";

const Inquirey = () => {
  return (
    <section
      data-layer="Section"
      className="Section w-full px-4 sm:px-6 md:px-10 lg:px-36 py-12 md:py-16 lg:py-24 bg-neutral-900 flex flex-col justify-start items-center gap-8 md:gap-9"
    >
      {/* Header */}
      <div
        data-layer="motion.div"
        className="MotionDiv w-full max-w-5xl mx-auto flex flex-col justify-start items-center gap-4 md:gap-8 text-center"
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

        <div data-layer="Submit an Inquiry" className="SubmitAnInquiry">
          <span className="text-white text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-[42px] md:leading-[50px]">
            Submit an{" "}
          </span>
          <span className="text-orange-300 text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-[42px] md:leading-[50px]">
            Inquiry
          </span>
        </div>

        <div
          data-layer="Tell us about your event and we'll be in touch wit"
          className="TellUsAboutYourEventAndWeLlBeInTouchWit max-w-xl text-white/40 text-sm md:text-base font-normal font-['Poppins'] leading-6"
        >
          Tell us about your event and we&apos;ll be in touch with a bespoke
          proposal.
        </div>
      </div>

      {/* Form */}
      <form
        data-layer="motion.form"
        className="MotionForm w-full max-w-2xl px-4 sm:px-6 md:px-9 py-6 md:py-7 bg-gradient-to-b from-orange-300/5 to-black/0 border border-white/10 flex flex-col justify-start items-stretch gap-5"
        onSubmit={(e) => e.preventDefault()}
      >
        {/* Top 2x2 grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name */}
          <div data-layer="Container" className="Container flex flex-col gap-1.5">
            <label
              data-layer="label"
              className="Label text-white/40 text-[9px] font-medium font-['Montserrat'] uppercase leading-3 tracking-wider"
            >
              Name
            </label>
            <div className="relative">
              <span
                data-svg-wrapper
                data-layer="User"
                className="User absolute left-3 top-1/2 -translate-y-1/2"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 13 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.0504 11.1084V10.0504C10.0504 9.48928 9.82751 8.9511 9.4307 8.5543C9.0339 8.15749 8.49572 7.93457 7.93455 7.93457H4.76074C4.19958 7.93457 3.6614 8.15749 3.26459 8.5543C2.86779 8.9511 2.64487 9.48928 2.64487 10.0504V11.1084"
                    stroke="white"
                    strokeOpacity="0.25"
                    strokeWidth="1.05794"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.34766 5.81866C7.51622 5.81866 8.46353 4.87135 8.46353 3.70279C8.46353 2.53422 7.51622 1.58691 6.34766 1.58691C5.17909 1.58691 4.23178 2.53422 4.23178 3.70279C4.23178 4.87135 5.17909 5.81866 6.34766 5.81866Z"
                    stroke="white"
                    strokeOpacity="0.25"
                    strokeWidth="1.05794"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <input
                className="Input w-full h-11 pl-8 pr-3.5 py-3 bg-stone-950 border border-white/10 text-white/90 placeholder:text-white/20 text-xs font-normal font-['Montserrat'] focus:outline-none focus:ring-1 focus:ring-orange-300/60"
                placeholder="Your full name"
              />
            </div>
          </div>

          {/* Event Date */}
          <div data-layer="Container" className="Container flex flex-col gap-1.5">
            <label className="Label text-white/40 text-[9px] font-medium font-['Montserrat'] uppercase leading-3 tracking-wider">
              Event Date
            </label>
            <div className="relative">
              <span
                data-svg-wrapper
                data-layer="Calendar"
                className="Calendar absolute left-3 top-1/2 -translate-y-1/2"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 13 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_343_2594)">
                    <path
                      d="M4.23169 1.05762V3.17349"
                      stroke="white"
                      strokeOpacity="0.25"
                      strokeWidth="1.05794"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8.46356 1.05762V3.17349"
                      stroke="white"
                      strokeOpacity="0.25"
                      strokeWidth="1.05794"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10.0504 2.11597H2.64485C2.06057 2.11597 1.58691 2.58962 1.58691 3.1739V10.5795C1.58691 11.1637 2.06057 11.6374 2.64485 11.6374H10.0504C10.6347 11.6374 11.1083 11.1637 11.1083 10.5795V3.1739C11.1083 2.58962 10.6347 2.11597 10.0504 2.11597Z"
                      stroke="white"
                      strokeOpacity="0.25"
                      strokeWidth="1.05794"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M1.58691 5.28979H11.1083"
                      stroke="white"
                      strokeOpacity="0.25"
                      strokeWidth="1.05794"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_343_2594">
                      <rect width="12.6952" height="12.6952" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </span>
              <input
                type="date"
                className="Input w-full h-11 pl-8 pr-3.5 py-3 bg-stone-950 border border-white/10 text-white/90 placeholder:text-white/20 text-xs font-normal font-['Montserrat'] focus:outline-none focus:ring-1 focus:ring-orange-300/60"
              />
            </div>
          </div>

          {/* Email */}
          <div data-layer="Container" className="Container flex flex-col gap-1.5">
            <label className="Label text-white/40 text-[9px] font-medium font-['Montserrat'] uppercase leading-3 tracking-wider">
              Email
            </label>
            <div className="relative">
              <span
                data-svg-wrapper
                data-layer="Icon"
                className="Icon absolute left-3 top-1/2 -translate-y-1/2"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_556_575)">
                    <path
                      d="M9.99019 1.99805H1.99804C1.4463 1.99805 0.999023 2.44532 0.999023 2.99707V8.99118C0.999023 9.54292 1.4463 9.9902 1.99804 9.9902H9.99019C10.5419 9.9902 10.9892 9.54292 10.9892 8.99118V2.99707C10.9892 2.44532 10.5419 1.99805 9.99019 1.99805Z"
                      stroke="white"
                      strokeOpacity="0.25"
                      strokeWidth="0.999019"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10.9892 3.49658L6.50861 6.34379C6.3544 6.4404 6.1761 6.49165 5.99412 6.49165C5.81214 6.49165 5.63384 6.4404 5.47962 6.34379L0.999023 3.49658"
                      stroke="white"
                      strokeOpacity="0.25"
                      strokeWidth="0.999019"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_556_575">
                      <rect width="11.9882" height="11.9882" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </span>
              <input
                type="email"
                className="Input w-full h-11 pl-8 pr-3.5 py-3 bg-stone-950 border border-white/10 text-white/90 placeholder:text-white/20 text-xs font-normal font-['Montserrat'] focus:outline-none focus:ring-1 focus:ring-orange-300/60"
                placeholder="Your email"
              />
            </div>
          </div>

          {/* Guest Count */}
          <div data-layer="Container" className="Container flex flex-col gap-1.5">
            <label className="Label text-white/40 text-[9px] font-medium font-['Montserrat'] uppercase leading-3 tracking-wider">
              Guest Count
            </label>
            <div className="relative">
              <span
                data-svg-wrapper
                data-layer="Users"
                className="Users absolute left-3 top-1/2 -translate-y-1/2"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 13 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_343_2615)">
                    <path
                      d="M8.46355 11.1084V10.0504C8.46355 9.48928 8.24062 8.9511 7.84382 8.5543C7.44702 8.15749 6.90884 7.93457 6.34767 7.93457H3.17386C2.61269 7.93457 2.07451 8.15749 1.67771 8.5543C1.28091 8.9511 1.05798 9.48928 1.05798 10.0504V11.1084"
                      stroke="white"
                      strokeOpacity="0.25"
                      strokeWidth="1.05794"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4.76077 5.81866C5.92934 5.81866 6.87665 4.87135 6.87665 3.70279C6.87665 2.53422 5.92934 1.58691 4.76077 1.58691C3.59221 1.58691 2.6449 2.53422 2.6449 3.70279C2.6449 4.87135 3.59221 5.81866 4.76077 5.81866Z"
                      stroke="white"
                      strokeOpacity="0.25"
                      strokeWidth="1.05794"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11.6373 11.1085V10.0505C11.6369 9.58172 11.4809 9.1263 11.1936 8.75578C10.9064 8.38526 10.5043 8.12062 10.0504 8.00342"
                      stroke="white"
                      strokeOpacity="0.25"
                      strokeWidth="1.05794"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8.46356 1.65576C8.91869 1.77229 9.3221 2.03699 9.61018 2.40812C9.89825 2.77925 10.0546 3.2357 10.0546 3.70552C10.0546 4.17533 9.89825 4.63178 9.61018 5.00291C9.3221 5.37404 8.91869 5.63874 8.46356 5.75527"
                      stroke="white"
                      strokeOpacity="0.25"
                      strokeWidth="1.05794"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_343_2615">
                      <rect width="12.6952" height="12.6952" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </span>
              <input
                type="number"
                className="Input w-full h-11 pl-8 pr-3.5 py-3 bg-stone-950 border border-white/10 text-white/90 placeholder:text-white/20 text-xs font-normal font-['Montserrat'] focus:outline-none focus:ring-1 focus:ring-orange-300/60"
                placeholder="Expected number of guests"
                min={0}
              />
            </div>
          </div>
        </div>

        {/* Selects */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <div data-layer="Container" className="Container flex flex-col gap-1.5">
            <label className="Label text-white/40 text-[9px] font-medium font-['Montserrat'] uppercase leading-3 tracking-wider">
              Event Type
            </label>
            <select className="Input w-full h-11 px-3.5 bg-stone-950 border border-white/10 text-white/70 text-xs font-normal font-['Montserrat'] focus:outline-none focus:ring-1 focus:ring-orange-300/60">
              <option>Wedding</option>
              <option>Corporate</option>
              <option>Private Party</option>
              <option>Other</option>
            </select>
          </div>

          <div data-layer="Container" className="Container flex flex-col gap-1.5">
            <label className="Label text-white/40 text-[9px] font-medium font-['Montserrat'] uppercase leading-3 tracking-wider">
              Select package
            </label>
            <select className="Input w-full h-11 px-3.5 bg-stone-950 border border-white/10 text-white/70 text-xs font-normal font-['Montserrat'] focus:outline-none focus:ring-1 focus:ring-orange-300/60">
              <option>Premium</option>
              <option>Standard</option>
              <option>VIP</option>
            </select>
          </div>
        </div>

        {/* Location */}
        <div data-layer="div" className="Div w-full flex flex-col gap-1.5">
          <label className="Label text-white/40 text-[9px] font-medium font-['Montserrat'] uppercase leading-3 tracking-wider">
            Location
          </label>
          <input
            className="Textarea w-full h-11 px-3.5 py-3 bg-stone-950 border border-white/10 text-white/90 placeholder:text-white/20 text-xs font-normal font-['Montserrat'] focus:outline-none focus:ring-1 focus:ring-orange-300/60"
            placeholder="Venue or city"
          />
        </div>

        {/* Special Requirements */}
        <div data-layer="div" className="Div w-full flex flex-col gap-1.5">
          <label className="Label text-white/40 text-[9px] font-medium font-['Montserrat'] uppercase leading-3 tracking-wider">
            Special Requirements
          </label>
          <textarea
            className="Textarea w-full min-h-28 px-3.5 py-3 bg-stone-950 border border-white/10 text-white/90 placeholder:text-white/20 text-xs font-normal font-['Montserrat'] leading-5 focus:outline-none focus:ring-1 focus:ring-orange-300/60 resize-none"
            placeholder="Tell us about your theme, dietary requirements, preferred spirits, or anything else we should know…"
          />
        </div>

        {/* Submit */}
        <button
          data-layer="button"
          className="Button w-full h-11 md:h-12 relative bg-orange-300 flex items-center justify-center gap-2"
          type="submit"
        >
          <span data-svg-wrapper data-layer="Send" className="Send">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_343_2651)">
                <path
                  d="M8.20867 12.2465C8.23012 12.2999 8.26742 12.3456 8.31555 12.3772C8.36369 12.4089 8.42035 12.4251 8.47795 12.4236C8.53554 12.4221 8.5913 12.403 8.63775 12.369C8.6842 12.3349 8.71911 12.2874 8.7378 12.2329L12.4084 1.50342C12.4265 1.45339 12.4299 1.39924 12.4184 1.34731C12.4068 1.29539 12.3807 1.24783 12.343 1.21021C12.3054 1.17259 12.2579 1.14647 12.2059 1.13489C12.154 1.12331 12.0999 1.12676 12.0498 1.14483L1.32034 4.81545C1.26584 4.83413 1.21837 4.86905 1.18429 4.9155C1.1502 4.96194 1.13115 5.01771 1.12967 5.0753C1.1282 5.13289 1.14437 5.18956 1.17603 5.23769C1.20769 5.28583 1.25332 5.32312 1.30679 5.34458L5.78494 7.14036C5.9265 7.19703 6.05512 7.28179 6.16305 7.38952C6.27097 7.49725 6.35596 7.62572 6.41289 7.76718L8.20867 12.2465Z"
                  stroke="#121212"
                  strokeWidth="1.12942"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12.3413 1.21265L6.16333 7.39001"
                  stroke="#121212"
                  strokeWidth="1.12942"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_343_2651">
                  <rect width="13.553" height="13.553" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </span>
          <span className="SubmitInquiry text-neutral-900 text-xs md:text-sm font-medium font-['Montserrat'] uppercase leading-4 tracking-widest">
            Submit Inquiry
          </span>
        </button>
      </form>
    </section>
  );
};

export default Inquirey;


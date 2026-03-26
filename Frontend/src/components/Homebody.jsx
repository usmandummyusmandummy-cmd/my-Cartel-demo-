// import React from "react";


// const Homebody = () => {
//   return (
//     <section
//       data-layer="Section"
//       className="Section w-full px-4 sm:px-6 md:px-10 lg:px-36 py-12 md:py-16 lg:py-20 bg-orange-300/20 flex flex-col justify-start items-center gap-6"
//     >
//       <div
//         data-layer="Frame 4"
//         className="Frame4 w-full max-w-6xl flex flex-col lg:flex-row items-start gap-8 lg:gap-12"
//       >
//         {/* Left text/content block */}
//         <div className="flex-1 space-y-4">
//           <div className="flex items-center gap-3">
//             <div
//               data-svg-wrapper
//               data-layer="Container"
//               className="Container"
//             >
//               <svg
//                 width="45"
//                 height="2"
//                 viewBox="0 0 45 2"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <rect width="44.5179" height="1.84563" fill="#C9A96E" />
//               </svg>
//             </div>
//             <div
//               data-layer="Our Story"
//               className="OurStory text-orange-300 text-[10.39px] font-normal font-['Poppins'] uppercase leading-4 tracking-[2.60px]"
//             >
//               Our Story
//             </div>
//           </div>

//           <div
//             data-layer="More Than Just A Drink."
//             className="MoreThanJustADrink mt-2"
//           >
//             <span className="block text-neutral-950 text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-[40px] md:leading-[50px]">
//               More Than Just
//             </span>
//             <span className="block text-orange-300 text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-[40px] md:leading-[50px]">
//               A Drink.
//             </span>
//           </div>

//           <div
//             data-layer="Cartel's was born out of a passion for perfect mix"
//             className="CartelSWasBornOutOfAPassionForPerfectMix max-w-xl text-neutral-950/50 text-sm md:text-base font-normal font-['Poppins'] leading-6 mt-4"
//           >
//             Cartel&apos;s was born out of a passion for perfect mixology.
//             Whether we are catering your wedding or sitting on your bar shelf,
//             our mission is to deliver excellence in every drop.
//           </div>

//           <div
//             data-layer="Paragraph"
//             className="Paragraph max-w-xl text-neutral-950/40 text-sm md:text-base font-normal font-['Poppins'] leading-6"
//           >
//             <div data-layer="Every bottle we craft and every event we curate te">
//               Every bottle we craft and every event we curate tells a story of
//               dedication, quality, and an unwavering commitment to the art of
//               the perfect pour.
//             </div>
//           </div>

//           <button
//             data-layer="Button"
//             className="Button mt-4 h-11 md:h-12 px-4 md:px-5 border border-orange-300 inline-flex justify-center items-center gap-2.5"
//           >
//             <span className="ReadOurStory text-center text-orange-300 text-xs md:text-sm font-medium font-['Poppins'] uppercase leading-4 tracking-widest">
//               Read Our Story
//             </span>
//           </button>
//         </div>

//         {/* Right image block */}
//         <div className="flex-1 w-full flex justify-center lg:justify-end mt-6 lg:mt-0">
//           <div className="relative w-full max-w-sm md:max-w-md lg:max-w-[488px]">
//             <div
//               data-layer="Container"
//               className="Container hidden sm:block w-full h-full border border-orange-300/20"
//             />
//             <img
//               data-layer="Image (Cocktail preparation)"
//               className="ImageCocktailPreparation w-full h-auto object-cover sm:-mt-4 sm:-ml-4 relative"
//               src={ }
//               alt="Cocktail preparation"
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Homebody;






import React from "react";
import imagecocktail from "../assets/images/image cocktail.png";   // using cocktail.png from src/assets/images

const Homebody = () => {
  return (
    <section
      data-layer="Section"
      className="w-full px-4 sm:px-6 md:px-10 lg:px-36 py-12 md:py-16 lg:py-20 bg-orange-300/20 flex flex-col justify-start items-center gap-6"
    >
      <div className="w-full max-w-6xl flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
        
        {/* Left text/content block */}
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-3">
            <svg
              width="45"
              height="2"
              viewBox="0 0 45 2"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="44.5179" height="1.84563" fill="#C9A96E" />
            </svg>

            <span className="text-orange-300 text-[10.39px] font-normal font-['Poppins'] uppercase tracking-[2.60px]">
              Our Story
            </span>
          </div>

          <div>
            <span className="block text-neutral-950 text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-[40px] md:leading-[50px]">
              More Than Just
            </span>
            <span className="block text-orange-300 text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-[40px] md:leading-[50px]">
              A Drink.
            </span>
          </div>

          <p className="max-w-xl text-neutral-950/50 text-sm md:text-base font-['Poppins'] leading-6 mt-4">
            Cartel&apos;s was born out of a passion for perfect mixology.
            Whether we are catering your wedding or sitting on your bar shelf,
            our mission is to deliver excellence in every drop.
          </p>

          <p className="max-w-xl text-neutral-950/40 text-sm md:text-base font-['Poppins'] leading-6">
            Every bottle we craft and every event we curate tells a story of
            dedication, quality, and an unwavering commitment to the art of
            the perfect pour.
          </p>

          <button className="mt-4 h-11 md:h-12 px-4 md:px-5 border border-orange-300 inline-flex justify-center items-center">
            <span className="text-orange-300 text-xs md:text-sm font-medium font-['Poppins'] uppercase tracking-widest">
              Read Our Story
            </span>
          </button>
        </div>

        {/* Right image block */}
        <div className="flex-1 w-full flex justify-center lg:justify-end mt-6 lg:mt-0">
          <div className="relative w-full max-w-sm md:max-w-md lg:max-w-[488px]">
            <div className="hidden sm:block w-full h-full border border-orange-300/20 absolute top-0 left-0" />

            <img
              className="w-full h-auto object-cover sm:-mt-4 sm:-ml-4 relative"
              src={imagecocktail}   // 👈 using imported image
              alt="Cocktail preparation"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Homebody;
import React from 'react'
import ContactHeroImg from '../../assets/images/ContactHero.png'
import ContactBodyImg from '../../assets/images/ContactBody.png'

const ContactHero = () => {
  return (
   <>
 
   {/* Hero Section */}
   <div className="w-full h-[300px] sm:h-[350px] md:h-[400px] lg:h-96 relative overflow-hidden">
     <div className="absolute inset-0">
       <img
         className="w-full h-full object-cover"
         src={ContactHeroImg}
         alt="Contact Hero"
       />
       <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/70 via-neutral-900/60 to-neutral-900" />
     </div>
     <div className="relative w-full h-full flex items-center justify-center px-4 sm:px-6 md:px-8">
       <div className="w-full max-w-2xl md:max-w-3xl lg:max-w-4xl text-center">
         <div className="flex justify-center mb-4">
           <div className="w-12 sm:w-16 h-[2px] bg-[#C9A96E]"></div>
         </div>
         <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium font-['Playfair_Display'] leading-tight mb-6">
           <span className="text-white">Let's Create </span>
           <span className="text-orange-300">Something Special.</span>
         </h1>
         <p className="text-sm sm:text-base md:text-lg text-white/50 leading-relaxed max-w-xl mx-auto md:max-w-2xl lg:max-w-3xl">
           Whether you're planning an exclusive event or looking to stock our premium mixers, we'd love to hear from you.
         </p>
       </div>
     </div>
   </div>

   {/* Contact Form Section */}
   <div className="w-full bg-orange-300/20 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-36 py-12 md:py-16 lg:py-20">
     <div className="max-w-6xl mx-auto">
       <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
         
         {/* Left Column - Form */}
         <div className="w-full lg:w-1/2">
           <div className="flex flex-col gap-4">
             {/* Line */}
             <div className="w-10 sm:w-12 h-[2px] bg-[#C9A96E]"></div>
             
             {/* Subtitle */}
             <p className="text-orange-300 text-xs sm:text-sm font-normal font-['Poppins'] uppercase tracking-wider">Send a Message</p>
             
             {/* Title */}
             <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-tight">
               <span className="text-stone-950">Start the </span>
               <span className="text-orange-300">Conversation.</span>
             </h2>
             
             {/* Description */}
             <p className="text-stone-950/40 text-sm sm:text-base font-normal font-['Poppins'] leading-6">
               Fill out the form below and our team will get back to you within 24 hours. For urgent inquiries, please call us directly.
             </p>
             
             {/* Form */}
             <form className="flex flex-col gap-4">
               {/* Name Input */}
               <div className="flex flex-col gap-1.5">
                 <label className="text-stone-950/70 text-xs font-medium font-['Poppins'] leading-4 tracking-wide">Full Name *</label>
                 <input
                   type="text"
                   placeholder="John Doe"
                   className="h-11 px-3.5 py-3 outline outline-1 outline-stone-950/10 text-stone-950/50 text-xs font-normal font-['Poppins']"
                 />
               </div>
               
               {/* Email Input */}
               <div className="flex flex-col gap-1.5">
                 <label className="text-stone-950/70 text-xs font-medium font-['Poppins'] leading-4 tracking-wide">Email Address *</label>
                 <input
                   type="email"
                   placeholder="john@example.com"
                   className="h-11 px-3.5 py-3 outline outline-1 outline-stone-950/10 text-stone-950/50 text-xs font-normal font-['Poppins']"
                 />
               </div>
               
               {/* Phone Input */}
               <div className="flex flex-col gap-1.5">
                 <label className="text-stone-950/70 text-xs font-medium font-['Poppins'] leading-4 tracking-wide">Phone Number</label>
                 <input
                   type="tel"
                   placeholder="+61 400 000 000"
                   className="h-11 px-3.5 py-3 outline outline-1 outline-stone-950/10 text-stone-950/50 text-xs font-normal font-['Poppins']"
                 />
               </div>
               
               {/* Select Input */}
               <div className="flex flex-col gap-1.5">
                 <label className="text-stone-950/70 text-xs font-medium font-['Poppins'] leading-4 tracking-wide">I'm Interested In *</label>
                 <select className="h-11 px-3.5 py-3 outline outline-1 outline-stone-950/10 text-stone-950/50 text-xs font-normal font-['Poppins'] appearance-none">
                   <option>Event Catering</option>
                   <option>Retail Products</option>
                   <option>Partnership</option>
                   <option>Other</option>
                 </select>
               </div>
               
               {/* Textarea */}
               <div className="flex flex-col gap-1.5">
                 <label className="text-stone-950/70 text-xs font-medium font-['Poppins'] leading-4 tracking-wide">Your Message *</label>
                 <textarea
                   placeholder="Tell us about your event or inquiry..."
                   rows="4"
                   className="h-32 px-3.5 py-3 outline outline-1 outline-stone-950/10 text-stone-950/50 text-xs font-normal font-['Poppins'] resize-none"
                 ></textarea>
               </div>
               
               {/* Submit Button */}
               <button
                 type="submit"
                 className="h-11 bg-orange-300 text-neutral-900 text-xs font-medium font-['Poppins'] uppercase leading-4 tracking-widest flex items-center justify-center gap-2 hover:bg-orange-400 transition-colors"
               >
                 Send Message
                 <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                   <g clipPath="url(#clip0_140_4707)">
                     <path d="M8.42159 12.5633C8.4436 12.6182 8.48186 12.665 8.53124 12.6974C8.58062 12.7299 8.63875 12.7465 8.69784 12.745C8.75692 12.7435 8.81413 12.7239 8.86178 12.689C8.90943 12.654 8.94525 12.6053 8.96442 12.5494L12.7301 1.54207C12.7486 1.49074 12.7522 1.43519 12.7403 1.38192C12.7284 1.32865 12.7016 1.27986 12.663 1.24127C12.6244 1.20267 12.5756 1.17587 12.5224 1.16399C12.4691 1.15211 12.4135 1.15565 12.3622 1.17419L1.35488 4.93986C1.29897 4.95903 1.25027 4.99485 1.2153 5.0425C1.18034 5.09015 1.16079 5.14736 1.15927 5.20644C1.15776 5.26553 1.17436 5.32366 1.20684 5.37304C1.23932 5.42242 1.28612 5.46068 1.34098 5.48269L5.93509 7.32497C6.08032 7.38312 6.21227 7.47007 6.32299 7.58059C6.43371 7.69111 6.5209 7.82291 6.57931 7.96803L8.42159 12.5633Z" stroke="#121212" strokeWidth="1.15867" strokeLinecap="round" strokeLinejoin="round"/>
                     <path d="M12.6602 1.24402L6.32227 7.58134" stroke="#121212" strokeWidth="1.15867" strokeLinecap="round" strokeLinejoin="round"/>
                   </g>
                   <defs>
                     <clipPath id="clip0_140_4707">
                       <rect width="13.904" height="13.904" fill="white"/>
                     </clipPath>
                   </defs>
                 </svg>
               </button>
             </form>
           </div>
         </div>
         
         {/* Right Column - Image and Social */}
         <div className="w-full lg:w-1/2 flex flex-col gap-7">
           {/* Image */}
           <div className="relative">
             <div className="absolute inset-0 border border-orange-300/20"></div>
             <img
               src={ContactBodyImg}
               alt="Contact"
               className="w-full h-auto object-cover"
             />
           </div>
           
           {/* Social Section */}
           <div className="outline outline-1 outline-stone-950/5 p-4 sm:p-6">
             <h3 className="text-stone-950 text-base font-medium font-['Playfair_Display'] leading-7 mb-2">
               <span className="text-stone-950">Follow Our </span>
               <span className="text-orange-300">Journey</span>
             </h3>
             <p className="text-stone-950/40 text-xs sm:text-sm font-normal font-['Poppins'] leading-5 mb-4">
               Stay up to date with new releases, event highlights, and behind-the-scenes content.
             </p>
             <div className="flex gap-3.5">
               <a href="#" className="w-10 h-10 outline outline-1 outline-stone-950/10 flex items-center justify-center hover:bg-orange-300/20 transition-colors">
                 <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                   <g clipPath="url(#clip0_140_4721)">
                     <path d="M12.3107 1.44836H5.06907C3.06934 1.44836 1.44824 3.06947 1.44824 5.0692V12.3109C1.44824 14.3106 3.06934 15.9317 5.06907 15.9317H12.3107C14.3105 15.9317 15.9316 14.3106 15.9316 12.3109V5.0692C15.9316 3.06947 14.3105 1.44836 12.3107 1.44836Z" stroke="#0D0D0D" strokeOpacity="0.6" strokeWidth="1.44833" strokeLinecap="round" strokeLinejoin="round"/>
                     <path d="M11.5862 8.23374C11.6756 8.83642 11.5726 9.45194 11.292 9.99275C11.0114 10.5336 10.5674 10.9721 10.0232 11.246C9.47897 11.52 8.86223 11.6153 8.26069 11.5185C7.65916 11.4217 7.10346 11.1377 6.67264 10.7069C6.24181 10.2761 5.95781 9.72036 5.86101 9.11882C5.76422 8.51729 5.85956 7.90055 6.13348 7.35632C6.40741 6.81209 6.84596 6.3681 7.38677 6.08748C7.92758 5.80687 8.5431 5.70393 9.14578 5.7933C9.76054 5.88446 10.3297 6.17092 10.7691 6.61038C11.2086 7.04983 11.4951 7.61898 11.5862 8.23374Z" stroke="#0D0D0D" strokeOpacity="0.6" strokeWidth="1.44833" strokeLinecap="round" strokeLinejoin="round"/>
                     <path d="M12.6729 4.70703H12.6812" stroke="#0D0D0D" strokeOpacity="0.6" strokeWidth="1.44833" strokeLinecap="round" strokeLinejoin="round"/>
                   </g>
                   <defs>
                     <clipPath id="clip0_140_4721">
                       <rect width="17.38" height="17.38" fill="white"/>
                     </clipPath>
                   </defs>
                 </svg>
               </a>
               <a href="#" className="w-10 h-10 outline outline-1 outline-stone-950/10 flex items-center justify-center hover:bg-orange-300/20 transition-colors">
                 <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                   <path d="M13.0352 1.44836H10.8627C9.90236 1.44836 8.98139 1.82984 8.30235 2.50888C7.62331 3.18792 7.24184 4.10889 7.24184 5.0692V7.2417H5.06934V10.1384H7.24184V15.9317H10.1385V10.1384H12.311L13.0352 7.2417H10.1385V5.0692C10.1385 4.87714 10.2148 4.69294 10.3506 4.55713C10.4864 4.42133 10.6706 4.34503 10.8627 4.34503H13.0352V1.44836Z" stroke="#0D0D0D" strokeOpacity="0.6" strokeWidth="1.44833" strokeLinecap="round" strokeLinejoin="round"/>
                 </svg>
               </a>
             </div>
           </div>
           
           {/* Quote */}
           <div className="border-l border-orange-300 pl-4 sm:pl-5 py-2">
             <p className="text-stone-950/50 text-sm font-normal font-['Poppins'] leading-6 mb-2">
               "We're not just here to sell products — we're here to build relationships and create unforgettable experiences."
             </p>
             <p className="text-orange-300 text-xs font-normal font-['Poppins'] leading-4 tracking-wide">— The Cartel's Team</p>
           </div>
         </div>
       </div>
     </div>
   </div>

   {/* Contact Info Section */}
   <div className="w-full bg-neutral-900 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-36 py-12 md:py-16 lg:py-20">
     <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
       
       {/* Email */}
       <div className="outline outline-1 outline-white/5 p-6 lg:p-8">
         <div className="w-7 h-7 mb-4">
           <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M23.2018 4.64001H4.64134C3.36001 4.64001 2.32129 5.67874 2.32129 6.96007V20.8804C2.32129 22.1617 3.36001 23.2004 4.64134 23.2004H23.2018C24.4831 23.2004 25.5218 22.1617 25.5218 20.8804V6.96007C25.5218 5.67874 24.4831 4.64001 23.2018 4.64001Z" stroke="#C9A96E" strokeWidth="2.32005" strokeLinecap="round" strokeLinejoin="round"/>
             <path d="M25.5218 8.12012L15.1164 14.7323C14.7583 14.9566 14.3442 15.0757 13.9216 15.0757C13.4989 15.0757 13.0849 14.9566 12.7267 14.7323L2.32129 8.12012" stroke="#C9A96E" strokeWidth="2.32005" strokeLinecap="round" strokeLinejoin="round"/>
           </svg>
         </div>
         <h3 className="text-white text-base font-medium font-['Playfair_Display'] leading-6 mb-2">Email Us</h3>
         <p className="text-white/60 text-xs font-normal font-['Poppins'] leading-4 mb-1">hello@cartels.com.au</p>
         <p className="text-white/30 text-xs font-normal font-['Poppins'] leading-4">We'll respond within 24 hours</p>
       </div>
       
       {/* Phone */}
       <div className="outline outline-1 outline-white/5 p-6 lg:p-8">
         <div className="w-7 h-7 mb-4">
           <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M25.5209 19.6277V23.1077C25.5223 23.4308 25.4561 23.7506 25.3267 24.0466C25.1972 24.3426 25.0074 24.6083 24.7693 24.8267C24.5313 25.0451 24.2502 25.2114 23.9442 25.3149C23.6381 25.4184 23.3138 25.4569 22.9921 25.4278C19.4225 25.0399 15.9936 23.8202 12.9811 21.8665C10.1782 20.0855 7.80192 17.7092 6.02089 14.9064C4.06042 11.8801 2.84038 8.43455 2.45961 4.84892C2.43062 4.52813 2.46875 4.20482 2.57155 3.89958C2.67436 3.59433 2.8396 3.31384 3.05675 3.07596C3.2739 2.83807 3.53821 2.64801 3.83284 2.51787C4.12747 2.38773 4.44597 2.32036 4.76806 2.32006H8.24815C8.81111 2.31452 9.35689 2.51387 9.78374 2.88097C10.2106 3.24806 10.4894 3.75785 10.5682 4.3153C10.7151 5.42901 10.9875 6.52252 11.3802 7.57498C11.5363 7.99018 11.5701 8.44142 11.4776 8.87523C11.385 9.30904 11.1701 9.70724 10.8582 10.0226L9.38497 11.4959C11.0363 14.4001 13.441 16.8047 16.3451 18.456L17.8184 16.9828C18.1338 16.6709 18.532 16.456 18.9658 16.3635C19.3996 16.2709 19.8508 16.3047 20.266 16.4608C21.3185 16.8535 22.412 17.1259 23.5257 17.2728C24.0892 17.3523 24.6038 17.6361 24.9717 18.0703C25.3396 18.5045 25.5351 19.0588 25.5209 19.6277Z" stroke="#C9A96E" strokeWidth="2.32005" strokeLinecap="round" strokeLinejoin="round"/>
           </svg>
         </div>
         <h3 className="text-white text-base font-medium font-['Playfair_Display'] leading-6 mb-2">Call Us</h3>
         <p className="text-white/60 text-xs font-normal font-['Poppins'] leading-4 mb-1">+61 3 9876 5432</p>
         <p className="text-white/30 text-xs font-normal font-['Poppins'] leading-4">Mon–Fri, 9am–6pm AEST</p>
       </div>
       
       {/* Location */}
       <div className="outline outline-1 outline-white/5 p-6 lg:p-8">
         <div className="w-7 h-7 mb-4">
           <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M23.2011 11.6003C23.2011 17.3923 16.7757 23.4244 14.618 25.2874C14.417 25.4386 14.1723 25.5203 13.9208 25.5203C13.6693 25.5203 13.4247 25.4386 13.2237 25.2874C11.066 23.4244 4.64062 17.3923 4.64062 11.6003C4.64062 9.13902 5.61836 6.77856 7.35874 5.03818C9.09911 3.2978 11.4596 2.32007 13.9208 2.32007C16.3821 2.32007 18.7426 3.2978 20.4829 5.03818C22.2233 6.77856 23.2011 9.13902 23.2011 11.6003Z" stroke="#C9A96E" strokeWidth="2.32005" strokeLinecap="round" strokeLinejoin="round"/>
             <path d="M13.9195 15.0803C15.8415 15.0803 17.3996 13.5222 17.3996 11.6002C17.3996 9.6782 15.8415 8.12012 13.9195 8.12012C11.9975 8.12012 10.4395 9.6782 10.4395 11.6002C10.4395 13.5222 11.9975 15.0803 13.9195 15.0803Z" stroke="#C9A96E" strokeWidth="2.32005" strokeLinecap="round" strokeLinejoin="round"/>
           </svg>
         </div>
         <h3 className="text-white text-base font-medium font-['Playfair_Display'] leading-6 mb-2">Visit Us</h3>
         <p className="text-white/60 text-xs font-normal font-['Poppins'] leading-4 mb-1">123 Collins Street</p>
         <p className="text-white/30 text-xs font-normal font-['Poppins'] leading-4">Melbourne VIC 3000, Australia</p>
       </div>
       
       {/* Hours */}
       <div className="outline outline-1 outline-white/5 p-6 lg:p-8">
         <div className="w-7 h-7 mb-4">
           <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M13.9206 25.5206C20.3272 25.5206 25.5208 20.327 25.5208 13.9203C25.5208 7.51369 20.3272 2.32007 13.9206 2.32007C7.51393 2.32007 2.32031 7.51369 2.32031 13.9203C2.32031 20.327 7.51393 25.5206 13.9206 25.5206Z" stroke="#C9A96E" strokeWidth="2.32005" strokeLinecap="round" strokeLinejoin="round"/>
             <path d="M13.9199 6.96008V13.9202L18.56 16.2403" stroke="#C9A96E" strokeWidth="2.32005" strokeLinecap="round" strokeLinejoin="round"/>
           </svg>
         </div>
         <h3 className="text-white text-base font-medium font-['Playfair_Display'] leading-6 mb-2">Business Hours</h3>
         <p className="text-white/60 text-xs font-normal font-['Poppins'] leading-4 mb-1">Monday – Friday</p>
         <p className="text-white/30 text-xs font-normal font-['Poppins'] leading-4">9:00 AM – 6:00 PM AEST</p>
       </div>
       
     </div>
   </div>
   </>
  )
}

export default ContactHero
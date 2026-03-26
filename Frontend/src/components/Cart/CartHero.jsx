

import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../../store/cartSlice'

const CartHero = () => {
  const dispatch = useDispatch()
  const cart = useSelector((state) => state.cart)
  return (
   <>
   <div data-layer="Section" className="Section self-stretch min-h-[698px] lg:h-[698px] relative bg-orange-300/20">
     <div data-layer="button" className="Button w-40 h-5 left-4 sm:left-8 md:left-12 lg:left-[182px] top-20 sm:top-24 lg:top-[127.98px] absolute">
       <div data-svg-wrapper data-layer="ArrowLeft" className="Arrowleft left-0 top-[1.20px] absolute">
         <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
         <path d="M8.99976 14.2494L3.75 8.9996L8.99976 3.74983" stroke="#0D0D0D" stroke-opacity="0.5" stroke-width="1.49993" stroke-linecap="round" stroke-linejoin="round"/>
         <path d="M14.2495 8.9996H3.75" stroke="#0D0D0D" stroke-opacity="0.5" stroke-width="1.49993" stroke-linecap="round" stroke-linejoin="round"/>
         </svg>
       </div>
       <div data-layer="Continue Shopping" className="ContinueShopping left-[26.99px] top-[-0.70px] absolute text-center justify-start text-stone-950/50 text-sm font-medium font-['Poppins'] leading-5">Continue Shopping</div>
     </div>
     <div data-layer="motion.div" className="MotionDiv size-20 sm:size-32 md:size-48 lg:size-96 left-4 sm:left-8 md:left-12 lg:left-[970.94px] top-32 sm:top-40 md:top-48 lg:top-[273px] absolute hidden sm:block" />
     <div data-layer="Frame 1707482142" className="Frame1707482142 w-full max-w-[1076px] left-0 sm:left-4 md:left-8 lg:left-[182px] right-0 sm:right-4 md:right-8 lg:right-auto top-32 sm:top-40 md:top-48 lg:top-[162.64px] absolute px-4 sm:px-8 md:px-12 lg:px-0 inline-flex flex-col justify-start items-start">
       <div data-layer="motion.div" className="MotionDiv self-stretch h-24 relative">
         <div data-svg-wrapper data-layer="div" className="Div left-0 top-0 absolute">
           <svg width="48" height="2" viewBox="0 0 48 2" fill="none" xmlns="http://www.w3.org/2000/svg">
           <rect width="47.9911" height="1.98864" fill="#C9A96E"/>
           </svg>
         </div>
         {cart.items.length > 0 && (
        <div data-layer="h1" className="H1 w-full max-w-[1232.02px] h-16 left-0 top-[13px] absolute">
          <div data-layer="Your Cart" className="YourCart left-0 top-[-0.10px] absolute justify-start"><span className="text-stone-950 text-2xl sm:text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-[48px] sm:leading-[60px] md:leading-[72px]">Your </span><span className="text-orange-300 text-2xl sm:text-3xl md:text-4xl font-medium font-['Playfair_Display'] leading-[48px] sm:leading-[60px] md:leading-[72px]">Cart</span></div>
        </div>
        )}
       </div>
       <div data-layer="Frame 9" className="Frame9 self-stretch flex flex-col lg:flex-row justify-start items-start gap-8 lg:gap-12">
         {cart.items.length === 0 ? (
           <div data-layer="Frame 22" className="Frame22 w-full max-w-[501px] h-auto lg:h-80 left-0 lg:left-[287.50px] top-0 lg:top-[100px] relative lg:absolute mx-auto lg:mx-0 text-center lg:text-left">
             <div data-layer="ShoppingBag" className="Shoppingbag size-12 sm:size-14 lg:size-16 left-1/2 lg:left-[215px] top-8 lg:top-[63px] absolute transform -translate-x-1/2 lg:transform-none overflow-hidden">
               <div data-svg-wrapper data-layer="Vector" className="Vector left-[8.88px] top-[5.92px] absolute">
                 <svg width="59" height="65" viewBox="0 0 59 65" fill="none" xmlns="http://www.w3.org/2000/svg">
                 <path d="M11.541 2.66589L2.66602 14.4992V55.9159C2.66602 57.4851 3.28938 58.99 4.39897 60.0996C5.50856 61.2092 7.01348 61.8326 8.58268 61.8326H49.9994C51.5685 61.8326 53.0735 61.2092 54.1831 60.0996C55.2927 58.99 55.916 57.4851 55.916 55.9159V14.4992L47.041 2.66589H11.541Z" stroke="#121212" stroke-width="5.33178" stroke-linecap="round" stroke-linejoin="round"/>
                 </svg>
               </div>
               <div data-svg-wrapper data-layer="Vector" className="Vector left-[8.88px] top-[17.75px] absolute">
                 <svg width="59" height="6" viewBox="0 0 59 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                 <path d="M2.66602 2.66589H55.916" stroke="#121212" stroke-width="5.33178" stroke-linecap="round" stroke-linejoin="round"/>
                 </svg>
               </div>
               <div data-svg-wrapper data-layer="Vector" className="Vector left-[23.67px] top-[29.58px] absolute">
                 <svg width="29" height="18" viewBox="0 0 29 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                 <path d="M26.3327 2.66589C26.3327 5.80429 25.086 8.81414 22.8668 11.0333C20.6476 13.2525 17.6377 14.4992 14.4993 14.4992C11.361 14.4992 8.3511 13.2525 6.13192 11.0333C3.91274 8.81414 2.66602 5.80429 2.66602 2.66589" stroke="#121212" stroke-width="5.33178" stroke-linecap="round" stroke-linejoin="round"/>
                 </svg>
               </div>
             </div>
             <div data-layer="Your Cart is Empty" className="YourCartIsEmpty left-0 lg:left-[82px] top-32 lg:top-[166px] relative lg:absolute text-center justify-start mt-20 lg:mt-0"><span className="text-neutral-900 text-2xl sm:text-3xl lg:text-4xl font-medium font-['Playfair_Display'] leading-[40px] sm:leading-[50px] lg:leading-[60px]">Your Cart is </span><span className="text-orange-300 text-2xl sm:text-3xl lg:text-4xl font-medium font-['Playfair_Display'] leading-[40px] sm:leading-[50px] lg:leading-[60px]">Empty</span></div>
             <div data-layer="Browse our collection and add some premium mixers" className="BrowseOurCollectionAndAddSomePremiumMixers left-0 lg:left-0 top-auto lg:top-[258px] relative lg:absolute text-center justify-start text-neutral-900/40 text-sm sm:text-base font-normal font-['Poppins'] leading-5 sm:leading-6 mt-4 lg:mt-0 px-4 lg:px-0">Browse our collection and add some premium mixers to your cart.</div>
           </div>
         ) : (
           <div className="w-full lg:w-[696px] space-y-4 lg:space-y-6">
           {cart.items.map((item) => (
             <div key={item.id} data-layer="motion.div" className="MotionDiv w-full h-auto lg:h-36 px-4 sm:px-6 pt-4 sm:pt-6 outline outline-[1.25px] outline-offset-[-1.25px] outline-stone-950/10 flex flex-col sm:flex-row justify-start items-start gap-4 sm:gap-6 relative">
               <img data-layer="ImageWithFallback" className="Imagewithfallback size-20 sm:size-24 relative flex-shrink-0" src={item.image} />
               <div data-layer="div" className="Div flex-1 h-auto lg:h-24 relative">
                 <div data-layer="h3" className="H3 w-full h-auto left-0 top-0 absolute">
                   <div data-layer="Classic Margarita Mixer" className="ClassicMargaritaMixer left-0 top-[0.29px] absolute justify-start text-stone-950 text-base sm:text-lg font-medium font-['Playfair_Display'] leading-6 sm:leading-7">{item.name}</div>
                 </div>
                 <div data-layer="p" className="P w-full h-auto left-0 top-8 sm:top-[31.62px] absolute">
                   <div data-layer="500ml" className="Ml left-0 top-[0.29px] absolute justify-start text-stone-950/30 text-xs font-normal font-['Poppins'] leading-5">{item.volume}</div>
                 </div>
                 <div data-layer="Container" className="Container w-full sm:w-[531px] h-auto lg:h-9 left-0 sm:left-[-0.08px] bottom-0 sm:bottom-auto sm:top-[61.62px] absolute inline-flex flex-col sm:flex-row justify-between items-start gap-4 sm:gap-0">
                   <div data-layer="Container" className="Container w-24 h-9 relative outline outline-[1.25px] outline-offset-[-1.25px] outline-stone-950/10">
                     <div data-layer="button" className="Button size-8 left-[1.25px] top-[1.25px] absolute" onClick={() => dispatch(decreaseQuantity(item.id))}>
                       <div data-layer="−" className="left-[11.56px] top-[5.10px] absolute text-center justify-start text-stone-950 text-sm font-medium font-['Poppins'] leading-5">−</div>
                     </div>
                     <div data-layer="span" className="Span w-10 h-8 left-[32.47px] top-[1.25px] absolute border-l-[1.25px] border-r-[1.25px] border-stone-950/10">
                       <div data-layer="1" className="left-[16.67px] top-[5.10px] absolute justify-start text-stone-950 text-sm font-normal font-['Poppins'] leading-5">{item.quantity}</div>
                     </div>
                     <div data-layer="button" className="Button size-8 left-[70.82px] top-[1.25px] absolute" onClick={() => dispatch(increaseQuantity(item.id))}>
                       <div data-layer="+" className="left-[10.56px] top-[5.10px] absolute text-center justify-start text-stone-950 text-sm font-medium font-['Poppins'] leading-5">+</div>
                     </div>
                   </div>
                   <div data-layer="Container" className="Container w-auto sm:w-20 h-8 flex justify-between sm:justify-start items-center gap-4 sm:gap-6">
                     <div data-layer="span" className="Span w-auto sm:w-7 h-8 relative">
                       <div data-layer="$38" className="38 left-0 top-[0.29px] absolute justify-start text-orange-300 text-lg sm:text-xl font-normal font-['Playfair_Display'] leading-7 sm:leading-8">{item.price}</div>
                     </div>
                     <div data-layer="button" className="Button size-5 inline-flex flex-col justify-start items-start" onClick={() => dispatch(removeFromCart(item.id))}>
                       <div data-svg-wrapper data-layer="Trash2" className="Trash2 relative">
                         <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                         <path d="M2.40625 4.81897H16.8632" stroke="#0D0D0D" stroke-opacity="0.4" stroke-width="1.60633" stroke-linecap="round" stroke-linejoin="round"/>
                         <path d="M15.2599 4.81897V16.0633C15.2599 16.8664 14.4567 17.6696 13.6536 17.6696H5.62195C4.81879 17.6696 4.01562 16.8664 4.01562 16.0633V4.81897" stroke="#0D0D0D" stroke-opacity="0.4" stroke-width="1.60633" stroke-linecap="round" stroke-linejoin="round"/>
                         <path d="M6.42188 4.81898V3.21265C6.42188 2.40949 7.22504 1.60632 8.0282 1.60632H11.2409C12.044 1.60632 12.8472 2.40949 12.8472 3.21265V4.81898" stroke="#0D0D0D" stroke-opacity="0.4" stroke-width="1.60633" stroke-linecap="round" stroke-linejoin="round"/>
                         <path d="M8.03125 8.83484V13.6538" stroke="#0D0D0D" stroke-opacity="0.4" stroke-width="1.60633" stroke-linecap="round" stroke-linejoin="round"/>
                         <path d="M11.2422 8.83484V13.6538" stroke="#0D0D0D" stroke-opacity="0.4" stroke-width="1.60633" stroke-linecap="round" stroke-linejoin="round"/>
                         </svg>
                       </div>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
           ))}
         </div>
         )}
         {cart.items.length > 0 && (
         <div data-layer="div" className="Div w-full lg:w-80 h-auto lg:h-96 relative outline outline-1 outline-offset-[-1.14px] outline-stone-950/10 mx-auto lg:mx-0 mt-8 lg:mt-0">
           <div data-layer="h2" className="H2 w-72 h-8 left-[29.23px] top-[29.22px] absolute">
             <div data-layer="Order Summary" className="OrderSummary left-0 top-[-0.62px] absolute justify-start text-stone-950 text-xl font-medium font-['Playfair_Display'] leading-8">Order Summary</div>
           </div>
           <div data-layer="Container" className="Container w-72 h-24 pb-px left-[29.23px] top-[81.90px] absolute border-b-1 border-stone-950/10 inline-flex flex-col justify-start items-start gap-3.5">
             <div data-layer="Container" className="Container self-stretch h-5 inline-flex justify-between items-start">
               <div data-layer="span" className="Span w-14 h-5 relative">
                 <div data-layer="Subtotal" className="Subtotal left-0 top-[-0.62px] absolute justify-start text-stone-950/50 text-xs font-normal font-['Poppins'] leading-5">Subtotal</div>
               </div>
               <div data-layer="span" className="Span w-11 h-5 relative">
                 <div data-layer="$38.00" className="3800 left-0 top-[-0.62px] absolute justify-start text-stone-950 text-xs font-normal font-['Poppins'] leading-5">${(cart.totalPrice || 0).toFixed(2)}</div>
               </div>
             </div>
             <div data-layer="Container" className="Container self-stretch h-5 inline-flex justify-between items-start">
               <div data-layer="span" className="Span w-14 h-5 relative">
                 <div data-layer="Shipping" className="Shipping left-0 top-[-0.62px] absolute justify-start text-stone-950/50 text-xs font-normal font-['Poppins'] leading-5">Shipping</div>
               </div>
               <div data-layer="span" className="Span w-10 h-5 relative">
                 <div data-layer="$12.00" className="1200 left-0 top-[-0.62px] absolute justify-start text-stone-950 text-xs font-normal font-['Poppins'] leading-5">${cart.totalPrice >= 100 ? '0.00' : '12.00'}</div>
               </div>
             </div>
             <div data-layer="p" className="P self-stretch h-4 relative">
               <div data-layer="Add $62.00 more for free shipping" className="Add6200MoreForFreeShipping left-0 top-[0.26px] absolute justify-start text-orange-300 text-xs font-normal font-['Poppins'] leading-4">{cart.totalPrice >= 100 ? 'You qualify for free shipping!' : `Add $${(100 - (cart.totalPrice || 0)).toFixed(2)} more for free shipping`}</div>
             </div>
           </div>
           <div data-layer="Container" className="Container w-72 h-9 left-[29.23px] top-[206.25px] absolute inline-flex justify-between items-start">
             <div data-layer="span" className="Span w-10 h-9 relative">
               <div data-layer="Total" className="Total left-0 top-[-0.35px] absolute justify-start text-stone-950 text-base font-semibold font-['Poppins'] leading-6">Total</div>
             </div>
             <div data-layer="span" className="Span w-20 h-9 relative">
               <div data-layer="$50.00" className="5000 left-0 top-[-1.49px] absolute justify-start text-orange-300 text-2xl font-normal font-['Playfair_Display'] leading-9">${((cart.totalPrice || 0) + (cart.totalPrice >= 100 ? 0 : 12)).toFixed(2)}</div>
             </div>
           </div>
           <div data-layer="button" className="Button w-72 h-11 left-[29.23px] top-[272.25px] absolute bg-orange-300">
             <div data-layer="Proceed to Checkout" className="ProceedToCheckout left-[50.07px] top-[14.30px] absolute text-center justify-start text-stone-950 text-xs font-medium font-['Poppins'] uppercase leading-4 tracking-widest">Proceed to Checkout</div>
           </div>
           <div data-layer="p" className="P w-72 h-4 left-[29.23px] top-[327.72px] absolute">
             <div data-layer="Secure checkout powered by Stripe" className="SecureCheckoutPoweredByStripe left-[44.45px] top-[0.26px] absolute text-center justify-start text-stone-950/30 text-xs font-normal font-['Poppins'] leading-4">Secure checkout powered by Stripe</div>
           </div>
         </div>
         )}
       </div>
     </div>
   </div>
   </>
  )
}

export default CartHero










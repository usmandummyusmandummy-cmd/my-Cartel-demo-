

import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { products } from "../../data/products";
import { addToCart } from "../../store/cartSlice";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  const product = products.find((p) => p.id === parseInt(id));

  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    // Add the product multiple times based on quantity
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart(product));
    }
  };

  // Check if product is already in cart
  const isProductInCart = cart.items.some(item => item.id === product.id);

  if (!product) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-orange-300/20">
        <h1 className="text-2xl text-stone-950">Product Not Found</h1>
      </div>
    );
  }

  return (
    <div className="w-full bg-orange-300/20 py-16 lg:py-24">
      <div className="w-full px-4 sm:px-8 lg:px-36">

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate("/shop")}
          className="flex items-center gap-2 mb-10 text-stone-950/50 hover:text-stone-950"
        >
          <span className="text-sm font-medium">← Back</span>
        </button>

        {/* MAIN SECTION */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">

          {/* IMAGE */}
          <div className="w-full lg:w-[494px] relative">
            <div className="relative w-full h-[350px] sm:h-[420px] lg:h-[512px]">
              <div className="absolute inset-0 border border-orange-300/20 translate-x-3 translate-y-3"></div>
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover relative z-10"
              />
            </div>
          </div>

          {/* CONTENT */}
          <div className="flex-1 flex flex-col gap-4">

            {/* LINE */}
            <div className="w-12 h-[2px] bg-orange-300"></div>

            {/* CATEGORY */}
            <span className="text-orange-300 text-xs uppercase tracking-widest">
              {product.category || "cocktail bases"}
            </span>

            {/* TITLE */}
            <h1 className="text-3xl sm:text-4xl font-medium text-stone-950 leading-tight">
              {product.name}
            </h1>

            {/* PRICE (FIXED ✅) */}
            <span className="text-orange-300 text-2xl sm:text-3xl">
              {product.price}
            </span>

            {/* DESCRIPTION */}
            <p className="text-stone-950/50 text-sm">
              {product.description}
            </p>

            {/* INFO */}
            <div className="border-t border-stone-950/10 pt-6 mt-4 flex flex-col gap-6">

              <div className="flex flex-col sm:flex-row gap-6">
                <div>
                  <p className="text-xs text-stone-950">Volume per unit</p>
                  <p className="text-xs text-stone-950/60">
                    {product.volume || "500ml"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-stone-950">Type</p>
                  <p className="text-xs text-stone-950/60">
                    {product.type || "Premium"}
                  </p>
                </div>
              </div>

              {/* HIGHLIGHTS + INGREDIENTS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                {/* Highlights */}
                <div>
                  <p className="text-xs mb-2">Highlights:</p>
                  <ul className="space-y-2 text-xs text-stone-950/60">
                    {(product.highlights || []).map((item, i) => (
                      <li key={i}>✔ {item}</li>
                    ))}
                  </ul>
                </div>

                {/* Ingredients */}
                <div>
                  <p className="text-xs mb-2">Ingredients:</p>
                  <ul className="space-y-2 text-xs text-stone-950/60">
                    {(product.ingredients || []).map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>

            {/* QUANTITY + BUTTONS */}
            <div className="mt-6 flex flex-col gap-4">

              {/* QUANTITY (WORKING ✅) */}
              <div className="flex items-center border border-stone-950/10 w-32">
                <button
                  disabled={quantity === 1}
                  className={`w-10 h-8 ${quantity === 1 ? "opacity-40 cursor-not-allowed" : ""}`}
                  onClick={() =>
                    setQuantity((prev) => (prev > 1 ? prev - 1 : 1))
                  }
                >
                  -
                </button>

                <div className="flex-1 text-center border-x border-stone-950/10">
                  {quantity}
                </div>

                <button
                  className="w-10 h-8"
                  onClick={() => setQuantity((prev) => prev + 1)}
                >
                  +
                </button>
              </div>

              {/* CONDITIONAL ADD TO CART / ADDED TO CART BUTTON */}
              {isProductInCart ? (
                // ADDED TO CART STATE - Green button with check icon
                <button className="w-full h-12 relative bg-green-600">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute left-[205.58px] top-[16.58px]">
                    <path d="M14.9995 4.49982L6.74983 12.7494L3 8.99961" stroke="white" strokeWidth="1.49993" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="absolute left-[240.57px] top-[16.29px] text-center justify-start text-white text-xs font-medium font-['Poppins'] uppercase leading-5 tracking-[2.56px]">
                    Added to Cart
                  </span>
                </button>
              ) : (
                // NORMAL ADD TO CART STATE
                <button 
                  onClick={handleAddToCart}
                  className="w-full bg-orange-300 py-3 text-xs uppercase tracking-widest hover:bg-orange-400 transition-colors"
                >
                  Add to Cart
                </button>
              )}

              {/* VIEW CART */}
              <button 
                onClick={() => navigate('/cart')}
                className="w-full border border-orange-300 py-3 text-xs uppercase text-orange-300 hover:bg-orange-300/10 transition-colors"
              >
                View Cart
              </button>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
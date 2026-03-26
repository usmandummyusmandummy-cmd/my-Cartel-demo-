import React, { useState } from 'react';
import ShopHeroSection from '../../components/Shop/ShopHeroSection';
import Variety from '../../components/Shop/Variety';
import List from '../../components/Shop/List';
import BodyFooter from '../../components/BodyFooter';

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('cocktail-bases');

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  return (
    <>
      <ShopHeroSection />
      <Variety onCategoryChange={handleCategoryChange} />
      <List selectedCategory={selectedCategory} />
      <BodyFooter />
    </>
  );
}

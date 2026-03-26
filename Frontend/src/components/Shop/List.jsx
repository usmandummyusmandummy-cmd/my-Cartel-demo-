import { products } from "../../data/products";
import ProductCard from "./ProductCard";

const List = ({ selectedCategory }) => {
  const filteredProducts = selectedCategory 
    ? products.filter(product => product.category === selectedCategory)
    : products;

  return (
    <div className="w-full py-20 px-4 sm:px-8 lg:px-36">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
};

export default List;
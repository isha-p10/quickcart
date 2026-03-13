import products from "../data/products";
import ProductCard from "./ProductCard";

function ProductList({ onAddToCart })  {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
  key={product.id}
  product={product}
  onAddToCart={onAddToCart}
/>
      ))}
    </div>
  );
}

export default ProductList;
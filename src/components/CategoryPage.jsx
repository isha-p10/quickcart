import { useParams } from "react-router-dom";
import ProductList from "./ProductList";

function CategoryPage({ products, onAddToCart }) {

  const { category } = useParams();

  const filtered = products.filter(
    p => p.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <div>
      <h2>{category}</h2>

      <ProductList
        products={filtered}
        onAddToCart={onAddToCart}
      />
    </div>
  );
}

export default CategoryPage;
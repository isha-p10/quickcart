import ProductList from "./ProductList";

function HomePage({ products, onAddToCart, searchTerm }) {

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (filteredProducts.length === 0) {
    return <p>No products found</p>;
  }

  return (
    <div>
      <ProductList
        products={filteredProducts}
        onAddToCart={onAddToCart}
      />
    </div>
  );
}

export default HomePage;
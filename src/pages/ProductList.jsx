import products from '../data/products.json';

export default function ProductList() {
  return (
    <div className="page">
      <h2>Product List</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <h3>{p.name}</h3>
            <p className="category">{p.category}</p>
            <p className="description">{p.description}</p>
            <div className="product-footer">
              <span className="price">₹{p.price.toFixed(2)}</span>
              <span className="stock">In stock: {p.stock}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

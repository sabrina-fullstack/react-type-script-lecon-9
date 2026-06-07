import type { ReactElement } from "react";
import { Link } from "react-router-dom";

interface Product {
  id: string;
  name: string; 
  price: number;
}

const products: Product[] = [
  { id: "1", name: "Product 1", price: 10 },
  { id: "2", name: "Product 2", price: 20 },
  { id: "3", name: "Product 3", price: 30 },
];

function ProductList(): ReactElement {
  return (
    <div>
      <h1>Product List</h1>
      {products.map((product) => (
        <div key={product.id}>
          <Link to={`/products/${product.id}`}>
            {product.name} - ${product.price}
          </Link>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
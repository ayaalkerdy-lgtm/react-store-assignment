
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="product-card">
      <div className="img-wrapper">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="card-body">
        <h3 className="product-title" title={product.title}>
          {product.title}
        </h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <button onClick={handleAdd} className="btn-primary">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
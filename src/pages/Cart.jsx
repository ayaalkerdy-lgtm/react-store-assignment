
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../redux/cartSlice';

export default function Cart() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const [customer, setCustomer] = useState({ name: '', address: '' });
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!customer.name.trim() || !customer.address.trim()) return;

    dispatch(clearCart());
    setOrderSubmitted(true);
    setCustomer({ name: '', address: '' });
  };

  if (orderSubmitted) {
    return (
      <div className="status-msg success">
        <h2>Order Confirmed!</h2>
        <p>Thank you for shopping with us.</p>
      </div>
    );
  }

  return (
    <section className="cart-section">
      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="status-msg">Your cart is currently empty.</p>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} />
                <div className="item-info">
                  <h4>{item.title}</h4>
                  <p>
                    ${item.price.toFixed(2)} × {item.quantity}
                  </p>
                </div>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="btn-danger"
                >
                  Remove
                </button>
              </div>
            ))}
            <h3 className="total-price">Total: ${totalPrice.toFixed(2)}</h3>
          </div>

          <form onSubmit={handleCheckout} className="checkout-form">
            <h3>Checkout Details</h3>
            <label>
              Full Name
              <input
                type="text"
                name="name"
                value={customer.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </label>
            <label>
              Shipping Address
              <input
                type="text"
                name="address"
                value={customer.address}
                onChange={handleChange}
                placeholder="Enter your address"
                required
              />
            </label>
            <button type="submit" className="btn-primary">
              Place Order
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
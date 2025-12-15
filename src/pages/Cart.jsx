import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = ({ updateCartCount }) => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(cart);
  };

  const updateQuantity = (id, change) => {
    const updatedCart = cartItems.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        if (newQuantity <= 0) {
          return null;
        }
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean);

    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    if (updateCartCount) {
      updateCartCount();
    }
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    if (updateCartCount) {
      updateCartCount();
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    alert(`Order placed successfully! Total: ₹${calculateTotal().toFixed(2)}`);
    localStorage.removeItem('cart');
    setCartItems([]);
    if (updateCartCount) {
      updateCartCount();
    }
    navigate('/');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container py-5">
          <div className="empty-cart text-center py-5">
            <div className="empty-cart-icon mb-4">
              <i className="bi bi-cart-x"></i>
            </div>
            <h2 className="mb-3">Your Cart is Empty</h2>
            <p className="text-muted mb-4">Looks like you haven't added anything to your cart yet.</p>
            <Link to="/menu" className="btn btn-primary btn-lg ripple">
              <i className="bi bi-arrow-left me-2"></i>
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container py-5">
        <h1 className="cart-title mb-4 fade-in">
          <i className="bi bi-cart3 me-2"></i>
          Shopping Cart
        </h1>

        <div className="row">
          <div className="col-lg-8">
            <div className="cart-items">
              {cartItems.map((item, index) => (
                <div 
                  key={item.id} 
                  className="cart-item"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="cart-item-image">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/150x150?text=' + item.name;
                      }}
                    />
                  </div>
                  <div className="cart-item-details">
                    <h5 className="cart-item-name">{item.name}</h5>
                    <p className="cart-item-category text-muted small mb-2">
                      {item.category}
                    </p>
                    <p className="cart-item-price">₹{item.price}</p>
                  </div>
                  <div className="cart-item-quantity">
                    <button 
                      className="quantity-btn"
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      <i className="bi bi-dash"></i>
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button 
                      className="quantity-btn"
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      <i className="bi bi-plus"></i>
                    </button>
                  </div>
                  <div className="cart-item-total">
                    <h5 className="mb-0">₹{(item.price * item.quantity).toFixed(2)}</h5>
                  </div>
                  <div className="cart-item-remove">
                    <button 
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => removeItem(item.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-4">
            <div className="cart-summary zoom-in">
              <h4 className="summary-title mb-4">
                <i className="bi bi-receipt me-2"></i>
                Order Summary
              </h4>
              <div className="summary-details">
                <div className="summary-row">
                  <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                  <span>₹{calculateTotal().toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Delivery Fee</span>
                  <span className="text-success">FREE</span>
                </div>
                <hr />
                <div className="summary-row total-row">
                  <span className="fw-bold">Total</span>
                  <span className="fw-bold total-amount">₹{calculateTotal().toFixed(2)}</span>
                </div>
              </div>
              <button 
                className="btn btn-primary btn-lg w-100 mt-4 ripple checkout-btn"
                onClick={handleCheckout}
              >
                <i className="bi bi-credit-card me-2"></i>
                Proceed to Checkout
              </button>
              <Link 
                to="/menu" 
                className="btn btn-outline-primary w-100 mt-3"
              >
                <i className="bi bi-arrow-left me-2"></i>
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;


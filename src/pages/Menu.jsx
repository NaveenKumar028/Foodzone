import { useState, useEffect } from 'react';
import { foodData, categories } from '../data/foodData';
import './Menu.css';

const Menu = ({ updateCartCount }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredFoods, setFilteredFoods] = useState(foodData);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredFoods(foodData);
    } else {
      setFilteredFoods(foodData.filter(food => food.category === selectedCategory));
    }
  }, [selectedCategory]);

  const addToCart = (food, event) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.id === food.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        ...food,
        quantity: 1
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    if (updateCartCount) {
      updateCartCount();
    }

    // Show success animation
    const btn = event.target.closest('.add-to-cart-btn');
    if (btn) {
      btn.classList.add('added');
      setTimeout(() => {
        btn.classList.remove('added');
      }, 1000);
    }
  };

  return (
    <div className="menu-page">
      <div className="menu-hero">
        <div className="container">
          <h1 className="menu-title fade-in">Our Menu</h1>
          <p className="menu-subtitle fade-in">Discover our delicious selection of food</p>
        </div>
      </div>

      <div className="container py-5">
        {/* Category Filter */}
        <div className="category-filter mb-5">
          <div className="d-flex flex-wrap justify-content-center gap-3">
            {categories.map((category, index) => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Food Grid */}
        <div className="row g-4">
          {filteredFoods.length > 0 ? (
            filteredFoods.map((food, index) => (
              <div key={food.id} className="col-lg-4 col-md-6">
                <div 
                  className="menu-food-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="menu-food-image-wrapper">
                    <img 
                      src={food.image} 
                      alt={food.name}
                      className="menu-food-image"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x300?text=' + food.name;
                      }}
                    />
                    <div className="menu-food-overlay">
                      <button 
                        className="btn btn-light btn-sm"
                        onClick={(e) => addToCart(food, e)}
                      >
                        <i className="bi bi-eye"></i> Quick View
                      </button>
                    </div>
                    <span className="menu-food-category">{food.category}</span>
                  </div>
                  <div className="menu-food-card-body">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="menu-food-name">{food.name}</h5>
                      <span className="menu-food-rating">
                        <i className="bi bi-star-fill text-warning"></i>
                        {food.rating}
                      </span>
                    </div>
                    <p className="menu-food-description text-muted small">
                      {food.description}
                    </p>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="menu-food-price">₹{food.price}</span>
                      <button 
                        className="btn btn-primary btn-sm ripple add-to-cart-btn"
                        onClick={(e) => addToCart(food, e)}
                      >
                        <i className="bi bi-cart-plus me-1"></i>
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <h4 className="text-muted">No items found in this category</h4>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;


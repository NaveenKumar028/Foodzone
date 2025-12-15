import { Link } from 'react-router-dom';
import { foodData } from '../data/foodData';
import './Home.css';

const Home = ({ updateCartCount }) => {
  const popularFoods = foodData.slice(0, 6);
  const categories = ["Pizza", "Burger", "Desserts", "Drinks"];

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
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content fade-in">
          <h1 className="hero-title">
            <span className="title-line">Delicious Food</span>
            <span className="title-line">Delivered to You</span>
          </h1>
          <p className="hero-subtitle">
            Order your favorite meals from the comfort of your home
          </p>
          <div className="hero-buttons">
            <Link to="/menu" className="btn btn-primary btn-lg me-3 ripple">
              Order Now
            </Link>
            <Link to="/menu" className="btn btn-outline-light btn-lg ripple">
              View Menu
            </Link>
          </div>
        </div>
        <div className="hero-image zoom-in">
          <div className="floating-food">
            <i className="bi bi-emoji-smile"></i>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section py-5">
        <div className="container">
          <h2 className="section-title text-center mb-5 fade-in">
            <span className="title-underline">Food Categories</span>
          </h2>
          <div className="row g-4">
            {categories.map((category, index) => (
              <div key={category} className="col-md-3 col-sm-6">
                <div 
                  className="category-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="category-icon">
                    {category === "Pizza" && <i className="bi bi-egg-fried"></i>}
                    {category === "Burger" && <i className="bi bi-cup-straw"></i>}
                    {category === "Desserts" && <i className="bi bi-cake2"></i>}
                    {category === "Drinks" && <i className="bi bi-cup-hot"></i>}
                  </div>
                  <h5 className="category-name">{category}</h5>
                  <Link to="/menu" className="category-link">
                    Explore <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Foods Section */}
      <section className="popular-foods-section py-5">
        <div className="container">
          <h2 className="section-title text-center mb-5 fade-in">
            <span className="title-underline">Popular Dishes</span>
          </h2>
          <div className="row g-4">
            {popularFoods.map((food, index) => (
              <div key={food.id} className="col-lg-4 col-md-6">
                <div 
                  className="food-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="food-image-wrapper">
                    <img 
                      src={food.image} 
                      alt={food.name}
                      className="food-image"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x300?text=' + food.name;
                      }}
                    />
                    <div className="food-overlay">
                      <button className="btn btn-light btn-sm">
                        <i className="bi bi-eye"></i> View
                      </button>
                    </div>
                  </div>
                  <div className="food-card-body">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="food-name">{food.name}</h5>
                      <span className="food-rating">
                        <i className="bi bi-star-fill text-warning"></i>
                        {food.rating}
                      </span>
                    </div>
                    <p className="food-description text-muted small">
                      {food.description}
                    </p>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="food-price">₹{food.price}</span>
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
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/menu" className="btn btn-outline-primary btn-lg ripple">
              View All Menu <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;


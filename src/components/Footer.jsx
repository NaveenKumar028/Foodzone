import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer mt-5">
      <div className="container py-5">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">
              <i className="bi bi-cup-hot-fill me-2"></i>
              FoodZone
            </h5>
            <p className="text-muted">
              Delivering delicious food to your doorstep. Fresh ingredients, 
              amazing flavors, and fast delivery.
            </p>
            <div className="social-icons mt-3">
              <a href="#" className="social-icon me-3">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="social-icon me-3">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="social-icon me-3">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/menu" className="footer-link">Menu</Link></li>
              <li><Link to="/cart" className="footer-link">Cart</Link></li>
            </ul>
          </div>
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold mb-3">Contact Us</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <i className="bi bi-geo-alt-fill me-2"></i>
                Velachery, Chennai, India
              </li>
              <li className="mb-2">
                <i className="bi bi-telephone-fill me-2"></i>
                6382660939
              </li>
              <li className="mb-2">
                <i className="bi bi-envelope-fill me-2"></i>
                naveens2842001@gmail.com
              </li>
            </ul>
          </div>
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold mb-3">Newsletter</h6>
            <p className="text-muted small">
              Subscribe to get special offers and updates
            </p>
            <div className="input-group">
              <input 
                type="email" 
                className="form-control" 
                placeholder="Your email"
              />
              <button className="btn btn-primary" type="button">
                <i className="bi bi-send"></i>
              </button>
            </div>
          </div>
        </div>
        <hr className="my-4" />
        <div className="row">
          <div className="col-md-12 text-center">
            <p className="text-muted mb-0">
              &copy; {new Date().getFullYear()} FoodZone. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


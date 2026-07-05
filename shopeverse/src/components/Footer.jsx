import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <h2>ShopVerse</h2>

          <p>
            Premium e-commerce experience
            built for modern shoppers.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Company</h4>

            <Link to="/">About</Link>

            <Link to="/">Careers</Link>

            <Link to="/">Press</Link>
          </div>

          <div className="footer-column">
            <h4>Support</h4>

            <Link to="/">Help Center</Link>

            <Link to="/">Privacy Policy</Link>

            <Link to="/">Terms & Conditions</Link>
          </div>

          <div className="footer-column">
            <h4>Shop</h4>

            <Link to="/products">
              Products
            </Link>

            <Link to="/wishlist">
              Wishlist
            </Link>

            <Link to="/cart">
              Cart
            </Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()}{' '}
          ShopVerse. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
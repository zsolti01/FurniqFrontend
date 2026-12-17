import { useState } from "react"
import { Armchair, Mail, ArrowRight } from "lucide-react"
import { FaInstagram, FaFacebook, FaYoutube, FaTiktok } from "react-icons/fa"
import './Footer.css'

export default function Footer() {

  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter email submitted:', email);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <Armchair className="footer-logo-icon" size={32} strokeWidth={2.2}/>
              <span className="footer-logo-text">Furniq</span>
            </div>
            <p className="footer-tagline">Designed for Living</p>
            <p className="footer-description">Stylish and comfortable furniture for every home</p>
            <div className="footer-socials">
              <span className="footer-social-box" aria-label="Instagram">
                <FaInstagram />
              </span>
              <span className="footer-social-box" aria-label="Facebook">
                <FaFacebook />
              </span>
              <span className="footer-social-box" aria-label="YouTube">
                <FaYoutube />
              </span>
              <span className="footer-social-box" aria-label="TikTok">
                <FaTiktok />
              </span>
            </div>
          </div>

          <div className="footer-links-group">
            <div className="footer-column">
              <h4>Shop</h4>
              <ul>
                <li>Categories</li>
                <li>Products</li>
                <li>Sale</li>
                <li>New Arrivals</li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Customer Service</h4>
              <ul>
                <li>Contact</li>
                <li>FAQ</li>
                <li>Shipping & Payment</li>
                <li>Returns</li>
                <li>Warranty</li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>About Us</h4>
              <ul>
                <li>About Us</li>
                <li>Privacy Policy</li>
                <li>Terms & Conditions</li>
              </ul>
            </div>
          </div>

          <div className="footer-newsletter">
            <h4>Subscribe to our newsletter!</h4>
            <p>Be the first to know about new products, sales and special offers!</p>
            <form className="footer-newsletter-form" onSubmit={handleNewsletterSubmit}>
              <div className="footer-input-wrapper">
                <Mail className="footer-mail-icon" size={18}/>
                <input type="email" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} required/>
              </div>
              <button type="submit" className="footer-submit-btn" aria-label="Subscribe">
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Furniq. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

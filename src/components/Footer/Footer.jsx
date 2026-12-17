import { useState } from "react"
import { Armchair, Mail, ArrowRight } from "lucide-react"
import { FaInstagram, FaFacebook, FaYoutube, FaTiktok } from "react-icons/fa"
import './Footer.css'

export default function Footer() {

  const [email, setEmail] = useState('')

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
        </div>
      </div>
    </footer>
  )
}

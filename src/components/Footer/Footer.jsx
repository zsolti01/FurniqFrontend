import { useState } from "react"
import { Armchair, Mail, ArrowRight } from "lucide-react"
import { FaInstagram, FaFacebook, FaYoutube, FaTiktok } from "react-icons/fa"
import { useTranslation } from "react-i18next"
import './Footer.css'

export default function Footer() {

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('https://formspree.io/f/xoewkywr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setEmail('');
        setStatus('subscribed');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <Armchair className="footer-logo-icon" size={32} strokeWidth={2.2}/>
              <span className="footer-logo-text">Furniq</span>
            </div>
            <p className="footer-tagline">{t('footer.tagline')}</p>
            <p className="footer-description">{t('footer.description')}</p>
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
              <h4>{t('footer.shop')}</h4>
              <ul>
                <li>{t('footer.categories')}</li>
                <li>{t('footer.products')}</li>
                <li>{t('footer.sale')}</li>
                <li>{t('footer.newArrivals')}</li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>{t('footer.customerService')}</h4>
              <ul>
                <li>{t('footer.contact')}</li>
                <li>{t('footer.faq')}</li>
                <li>{t('footer.shippingAndPayment')}</li>
                <li>{t('footer.returns')}</li>
                <li>{t('footer.warranty')}</li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>{t('footer.aboutUs')}</h4>
              <ul>
                <li>{t('footer.aboutUs')}</li>
                <li>{t('footer.privacyPolicy')}</li>
                <li>{t('footer.termsAndConditions')}</li>
              </ul>
            </div>
          </div>

          <div className="footer-newsletter">
            <h4>{t('footer.subscribe')}</h4>
            <p>{t('footer.subscribeDescription')}</p>
            <form className="footer-newsletter-form" onSubmit={handleNewsletterSubmit}>
              <div className="footer-input-wrapper">
                <Mail className="footer-mail-icon" size={18}/>
                <input type="email" placeholder={t('footer.newsletterInputPlaceholder')} value={email} onChange={(e) => setEmail(e.target.value)} required/>
              </div>
              <button type="submit" className="footer-submit-btn" aria-label="Subscribe">
                <ArrowRight size={20} />
              </button>
            </form>
            {status === 'subscribed' && <p>{t('footer.newsletterTY')}</p>}
            {status === 'error' && <p>{t('footer.newsletterError')}</p>}
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Furniq. {t('footer.footerBottom')}</p>
        </div>
      </div>
    </footer>
  )
}

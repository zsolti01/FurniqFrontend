import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { useTranslation } from "react-i18next"
import './PromoBanner.css'

export default function PromoBanner() {

    const { t } = useTranslation();

  return (
    <section className="promo-section">
        <div className="promo-container">
            <div className="promo-card">
                <img src="/images/promo-banner.jpg" className="promo-bg-image" aria-hidden="true" />

                <div className="promo-fade-overlay" aria-hidden="true"></div>

                <div className="promo-content">
                    <h2>{t('mainPage.promoBannerTitle')}</h2>
                    <p>{t('mainPage.promoBannerSubtitle')}</p>
                    <Link to="/products" className="promo-btn">
                        <span>{t('mainPage.promoBannerButton')}</span>
                        <ArrowRight size={18} strokeWidth={2} />
                    </Link>
                </div>

                <div className="promo-badge" aria-label="">
                    <svg viewBox="0 0 120 120" className="promo-badge-shape" aria-hidden="true">
                        <path d="M60,2 C68,2 72,9 80,11 C88,13 95,8 101,14 C107,20 102,27 104,35 C106,43 113,47 113,55 C113,63 106,67 104,75 C102,83 107,90 101,96 C95,102 88,97 80,99 C72,101 68,108 60,108 C52,108 48,101 40,99 C32,97 25,102 19,96 C13,90 18,83 16,75 C14,67 7,63 7,55 C7,47 14,43 16,35 C18,27 13,20 19,14 C25,8 32,13 40,11 C48,9 52,2 60,2 Z" />
                    </svg>
                    <span className="promo-badge-text">-20%</span>
                </div>
            </div>
        </div>
    </section>
  )
}

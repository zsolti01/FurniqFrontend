import { useState, useEffect} from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import './Hero.css'

const images = [
    '/images/hero/hero-1.jpg',
    '/images/hero/hero-2.jpg',
    '/images/hero/hero-3.jpg',
    '/images/hero/hero-4.jpg',
];

export default function Hero({onClick}) {

    const [currentIndex, setCurrentIndex] = useState(0);

    const { t } = useTranslation();

    useEffect(() => {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      }, 4000);
    
      return () => clearInterval(timer);
    }, []);
    
  return (
    <section className="mainpage-hero">
        <div className="mainpage-hero-bg-slider" aria-hidden="true">
            {images.map((src, index) => (
                    <img key={src} src={src} alt={`Cozy room ${index + 1}`} className={`mainpage-hero-bg-image ${index === currentIndex ? "active" : ""}`} />
            ))}
        </div>

        <div className="mainpage-hero-fade-overlay" aria-hidden="true"></div>

        <div className="mainpage-hero-container">
            <div className="mainpage-hero-text-box">
                <span className="mainpage-hero-eyebrow">{t('mainPage.eyebrow')}</span>
                <h1>{t('mainPage.title')}</h1>
                <p>{t('mainPage.description')}</p>

                <button className="mainpage-hero-btn" onClick={onClick}>
                  <span>{t('mainPage.shopNow')}</span>
                  <ArrowRight size={18} strokeWidth={2}/>
                </button>
            </div>

            <div className="mainpage-hero-dots" role="tablist" aria-label="Hero slides">
              {images.map((_, index) => (
                <button key={index} type="button" aria-label={`Slide ${index + 1}`} className={`mainpage-hero-dot ${index === currentIndex ? 'active' : ''}`} onClick={() => setCurrentIndex(index)} />
              ))}
            </div>
        </div>
    </section>
  )
}

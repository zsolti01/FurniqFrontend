import { Armchair, ArrowRight } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom";
import './CategoriesListFooterBanner.css'

export default function CategoriesListFooterBanner() {

    const { t } = useTranslation();

  return (
    <section className="categories-list-footer-wrapper">
        <div className="categories-list-footer-container">
            <div className="categories-list-footer-card">
                <div className="categories-list-footer-left">
                    <div className="categories-list-footer-icon" aria-hidden="true">
                        <Armchair size={34} strokeWidth={1.6}/>
                    </div>

                    <div className="categories-list-footer-text">
                        <h2>{t('categoriesPage.footerTextH2')}</h2>
                        <p>{t('categoriesPage.footerTextP')}</p>
                    </div>
                </div>

                <Link to="/products" className="categories-list-footer-btn">
                    <span>{t('categoriesPage.footerTextLink')}</span>
                    <ArrowRight size={18} strokeWidth={2}/>
                </Link>
            </div>
        </div>
    </section>
  )
}

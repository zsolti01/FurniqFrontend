import { Link } from "react-router-dom"
import { Home } from "lucide-react"
import { useTranslation } from "react-i18next"
import './ProductsHeader.css'

export default function ProductsHeader() {

    const { t } = useTranslation();

  return (
    <header className="products-header-banner">
        <img src="/images/products-header.jpg" className="products-header-bg" aria-hidden="true" />

        <div className="products-header-overlay" aria-hidden="true"></div>

        <div className="products-header-container">
            <nav className="products-breadcrumb" aria-label='Breadcrumb'>
                <Link to="/" className='products-breadcrumb-home' aria-label='Home'>
                    <Home size={16} strokeWidth={2} />
                </Link>
                <span className="products-breadcrumb-separator">/</span>
                <span className="products-breadcrumb-current">{t('productsPage.breadcrumb')}</span>
            </nav>

            <div className="products-header-text">
                <h1>{t('productsPage.title')}</h1>
                <p>{t('productsPage.desc')}</p>
            </div>
        </div>
    </header>
  )
}

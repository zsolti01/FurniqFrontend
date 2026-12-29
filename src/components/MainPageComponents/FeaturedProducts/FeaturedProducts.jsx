import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import products from '../../../data/products.js'
import FeaturedProductCard from '../FeaturedProductCard/FeaturedProductCard.jsx'
import './FeaturedProducts.css'

export default function Products() {

  const { t } = useTranslation();

  return (
    <section className="featured-products-component">
      <div className="featured-products-container">
        <div className="featured-products-header">
          <h2>{t('mainPage.featuredProducts')}</h2>
          <Link to="/products" className='all-products-link'>
            <span>{t('mainPage.allProducts')}</span>
            <ArrowRight size={18} strokeWidth={2} />
          </Link>
        </div>

        <div className="featured-products-grid">
          {products.slice(7, 11).map((product) => (
            <FeaturedProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

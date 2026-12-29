import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import './Products.css'
import products from '../../../data/products.js'
import FeaturedProductCard from '../../MainPageComponents/FeaturedProductCard/FeaturedProductCard.jsx'

export default function Products() {

  const { t } = useTranslation();

  return (
    <div className='products-component'>

      <div className="products-header">
        <h2>{t('mainPage.featuredProducts')}</h2>
        <Link to="/products" className='all-products-link'>{t('mainPage.allProducts')} <span>&#8594;</span></Link>
      </div>

      <div className="products-grid">

        {products.slice(0, 12).map((product) => (
          <FeaturedProductCard key={product.id} product={product} />
        ))}

      </div>

    </div>
  )
}

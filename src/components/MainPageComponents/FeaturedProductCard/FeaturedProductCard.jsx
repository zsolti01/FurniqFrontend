import { useTranslation } from 'react-i18next'
import './FeaturedProductCard.css'

export default function FeaturedProductCard({ product, onClick }) {

  const { t } = useTranslation();

  return (
    <div className="featured-product-card" onClick={() => onClick && onClick(product)}>

        <div className="featured-product-image-box">
          <img src={product.img} alt={product.name} />
        </div>

        <div className='featured-product-info'>
            <h3>{product.name}</h3>
            <p>{product.category}</p>
            <h4>{Number(product.price).toLocaleString('hu-HU')} Ft</h4>

            <button type='button' className="featured-product-details-btn" onClick={(e) => {e.stopPropagation(); if (onClick) onClick(product);}}>
              {t('mainPage.featuredProductCardBtn')}
            </button>
        </div>

    </div>
  )
}

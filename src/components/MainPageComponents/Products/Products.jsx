import { Link } from 'react-router-dom'
import './Products.css'
import products from '../../../data/products.js'
import ProductCard from '../../MainPageComponents/ProductCard/ProductCard.jsx'

export default function Products() {
  return (
    <div className='products-component'>

      <div className="products-header">
        <h2>Featured Products</h2>
        <Link to="/products" className='all-products-link'>All Products <span>&#8594;</span></Link>
      </div>

      <div className="products-grid">

        {products.slice(0, 12).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}

      </div>

    </div>
  )
}

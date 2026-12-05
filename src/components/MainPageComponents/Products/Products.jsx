import './Products.css'
import products from '../../../data/products.js'
import ProductCard from '../../MainPageComponents/ProductCard/ProductCard.jsx'

export default function Products() {
  return (
    <div className='products-component'>

      <h2>Featured Products</h2>

      <div className="products-grid">

        {products.slice(0, 12).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}

      </div>

    </div>
  )
}

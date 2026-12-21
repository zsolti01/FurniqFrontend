import { useTranslation } from "react-i18next"
// import ProductCard from "../../components/ProductCard/ProductCard.jsx"
import Navbar from "../../components/Navbar/Navbar.jsx"
import Sidebar from "../../components/Sidebar/Sidebar.jsx"
// import products from '../../data/products.js'
import './ProductsPage.css'

export default function ProductsPage() {

  const { t } = useTranslation();

  return (
    <div className='products-page'>

        <Navbar />
        <Sidebar />

        <h1>{t('productsPage.title')}</h1>

        <h1>{t('productsPage.404errorMessage')}</h1>

        <div className='products-grid'>

            {/* {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))} */}

        </div>

    </div>
  )
}

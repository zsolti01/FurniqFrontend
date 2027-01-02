import ProductsFilterSidebar from '../../components/ProductsPageComponents/ProductsFilterSidebar/ProductsFilterSidebar'
import ProductsHeader from '../../components/ProductsPageComponents/ProductsHeader/ProductsHeader'
import './ProductsPage.css'

export default function ProductsPage() {

  return (
    <main className="products-page">
      <ProductsHeader />
      <ProductsFilterSidebar />
    </main>
  )
}

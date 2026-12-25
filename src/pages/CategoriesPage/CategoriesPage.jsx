import './CategoriesPage.css'
import Header from "../../components/CategoriesPageComponents/Header/Header"
import CategoriesList from "../../components/CategoriesPageComponents/CategoriesList/CategoriesList"
import CategoriesListFooterBanner from '../../components/CategoriesPageComponents/CategoriesListFooterBanner/CategoriesListFooterBanner'

export default function CategoriesPage() {
  return (
    <div className="categories-page">
        <div className='header'>
            <Header />
        </div>

        <div className="categories-list">
            <CategoriesList />
        </div>

        <CategoriesListFooterBanner />
    </div>
  )
}

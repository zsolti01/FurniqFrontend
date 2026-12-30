import './CategoriesPage.css'
import CategoriesHeader from "../../components/CategoriesPageComponents/CategoriesHeader/CategoriesHeader"
import CategoriesList from "../../components/CategoriesPageComponents/CategoriesList/CategoriesList"
import CategoriesListFooterBanner from '../../components/CategoriesPageComponents/CategoriesListFooterBanner/CategoriesListFooterBanner'

export default function CategoriesPage() {
  return (
    <main className="categories-page">
        <CategoriesHeader />
        <CategoriesList />
        <CategoriesListFooterBanner />
    </main>
  )
}

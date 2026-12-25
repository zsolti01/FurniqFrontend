import './CategoriesPage.css'
import Header from "../../components/CategoriesPageComponents/Header/Header"
import CategoriesList from "../../components/CategoriesPageComponents/CategoriesList/CategoriesList"
import CategoriesListFooterBanner from '../../components/CategoriesPageComponents/CategoriesListFooterBanner/CategoriesListFooterBanner'

export default function CategoriesPage() {
  return (
    <main className="categories-page">
        <Header />
        <CategoriesList />
        <CategoriesListFooterBanner />
    </main>
  )
}

import './CategoriesPage.css'
import Navbar from "../../components/Navbar/Navbar";
import Header from "../../components/CategoriesPageComponents/Header/Header"
import CategoriesList from "../../components/CategoriesPageComponents/CategoriesList/CategoriesList"

export default function CategoriesPage() {
  return (
    <div className="categories-page">
        <Navbar />

        <div className='header'>
            <Header />
        </div>

        <div className="categories-list">
            <CategoriesList />
        </div>
    </div>
  )
}

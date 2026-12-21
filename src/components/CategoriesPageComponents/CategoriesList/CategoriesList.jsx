import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import './CategoriesList.css'
import CategoryCard from '../../MainPageComponents/CategoryCard/CategoryCard'

export default function CategoriesList() {

  const [categories, setCategories] = useState([])
  const { t } = useTranslation();

  useEffect(() => {
    fetch('https://localhost:7080/api/Category')
    .then(resp => resp.json())
    .then(data => setCategories(data))
  }, [])

  return (
    <div className='categories-page-categories'>
      <h1>{t('categoriesPage.404errorMessage1')}</h1>
      <h1>{t('categoriesPage.404errorMessage2')}</h1>
      <div className="categories-page-categories-grid">
        {categories.map((category) => {
          return <CategoryCard key={category.id} name={category.name} imgUrl={category.imgUrl} />
        })}
      </div>
    </div>
  )
}

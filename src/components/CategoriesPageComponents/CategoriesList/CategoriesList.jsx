import { useState, useEffect } from 'react'
import './CategoriesList.css'
//import categories from '../../../data/categories'
import CategoryCard from '../../MainPageComponents/CategoryCard/CategoryCard'

export default function CategoriesList() {

  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetch('https://localhost:7080/api/Category')
    .then(resp => resp.json())
    .then(data => setCategories(data))
  }, [])

  return (
    <div className='categories-page-categories'>
      <div className="categories-page-categories-grid">
        {categories.map((category) => {
          return <CategoryCard key={category.id} name={category.name} imgUrl={category.imgUrl} />
        })}
      </div>
    </div>
  )
}

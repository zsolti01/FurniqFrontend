import { useState, useEffect } from 'react'
import './CategoriesList.css'
import CategoriesListCard from '../CategoriesListCard/CategoriesListCard'

export default function CategoriesList() {

  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetch('https://localhost:7080/api/Category')
    .then(resp => resp.json())
    .then(data => setCategories(data))
  }, [])

  return (
    <section className='categories-page-categories'>
      <div className="categories-page-categories-grid">
        {categories.map((category) => {
          return <CategoriesListCard key={category.id} name={category.name} imgUrl={category.imgUrl} />
        })}
      </div>
    </section>
  )
}

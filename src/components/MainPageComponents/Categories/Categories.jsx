import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import './Categories.css'
import CategoryCard from '../CategoryCard/CategoryCard'

export default function Categories({sectionRef}) {

  const [categories, setCategories] = useState([])

  const { t } = useTranslation();

  useEffect(() => {
    fetch('https://localhost:7080/api/Category/featured')
    .then(resp => resp.json())
    .then(data => setCategories(data))
  }, [])

  return (
    <div ref={sectionRef} className='categories-component'>

      <div className="categories-header">
        <h2>{t('mainPage.ourTopCategories')}</h2>
        <Link to="/categories" className='all-categories-link'>{t('mainPage.allCategories')} <span>&#8594;</span></Link>
      </div>
      
      <div className='categories-grid'>

        {categories.slice(0, 4).map((category) => {
          return <CategoryCard key={category.id} name={category.name} imgUrl={category.imgUrl} />
        })}
        
      </div>

    </div>
  )
}

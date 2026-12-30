import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import CategoryCard from '../CategoryCard/CategoryCard'
import './FeaturedCategories.css'

export default function Categories({sectionRef}) {

  const [categories, setCategories] = useState([])

  const { t } = useTranslation();

  useEffect(() => {
    fetch('/api/Category/featured')
    .then(resp => resp.json())
    .then(data => setCategories(data))
  }, [])

  return (
    <section className="featured-categories-component" ref={sectionRef}>
      <div className="featured-categories-container">
        <div className="featured-categories-header">
          <h2>{t('mainPage.ourTopCategories')}</h2>
          <Link to="/categories" className='all-categories-link'>
            <span>{t('mainPage.allCategories')}</span>
            <ArrowRight size={18} strokeWidth={2} />
          </Link>
        </div>

        <div className="featured-categories-grid">
          {categories.slice(0, 4).map((category) => {
            return <CategoryCard key={category.id} name={category.name} imgUrl={category.imgUrl} />
          })}
        </div>
      </div>
    </section>
  )
}

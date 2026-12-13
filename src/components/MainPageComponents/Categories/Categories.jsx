import { Link } from 'react-router-dom'
import './Categories.css'
import categories from '../../../data/categories.js'
import CategoryCard from '../CategoryCard/CategoryCard'

export default function Categories({sectionRef}) {
  return (
    <div ref={sectionRef} className='categories-component'>

      <div className="categories-header">
        <h2>Our top Categories</h2>
        <Link to="/categories" className='all-categories-link'>All Categories <span>&#8594;</span></Link>
      </div>
      
      <div className='categories-grid'>

        {categories.slice(0, 4).map((category) => {
          return <CategoryCard key={category.id} name={category.name} imgUrl={category.imgUrl} />
        })}
        
      </div>

    </div>
  )
}

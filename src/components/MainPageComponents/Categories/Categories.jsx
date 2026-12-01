import './Categories.css'
import categories from '../../../data/categories.js'
import CategoryCard from '../CategoryCard/CategoryCard'

export default function Categories({sectionRef}) {
  return (
    <div ref={sectionRef} className='categories-component'>

      <h2>Our top Categories</h2>
      
      <div className='categories-grid'>
        {categories.map((category) => {
          return <CategoryCard key={category.id} name={category.name} imgUrl={category.imgUrl} />
        })}
      </div>

    </div>
  )
}

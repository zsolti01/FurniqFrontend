import './CategoriesList.css'
import categories from '../../../data/categories'
import CategoryCard from '../../MainPageComponents/CategoryCard/CategoryCard'

export default function CategoriesList() {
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

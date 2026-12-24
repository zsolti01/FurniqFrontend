import { Sofa, BedDouble, CookingPot, Utensils, Bath, Shirt, Monitor, Umbrella, ArrowRight, LayoutGrid } from 'lucide-react'
import { useTranslation } from 'react-i18next';
import './CategoriesListCard.css'

const categoryIcons = {
    'Living Room': Sofa,
    'Bedroom': BedDouble,
    'Kitchen': CookingPot,
    'Dining Room': Utensils,
    'Bathroom': Bath,
    'Hallway': Shirt,
    'Home Office': Monitor,
    'Outdoor & Garden': Umbrella,
};

export default function CategoriesListCard(props) {

    const IconComponent = categoryIcons[props.name] || LayoutGrid;

    const { t } = useTranslation();

  return (
    <div className="categories-list-card" onClick={props.onClick}>
        <img src={props.imgUrl} alt={props.name} className='categories-list-card-bg' />

        <div className="categories-list-card-overlay" aria-hidden="true"></div>

        <div className="categories-list-card-info">
            <div className="categories-list-card-icon-box">
                <IconComponent size={20} strokeWidth={1.8} />
            </div>

            <div className="categories-list-card-text">
                <h3>{props.name}</h3>
                <span>{t('categoriesPage.productCount')}</span>
            </div>

            <div className="categories-list-card-arrow">
                <ArrowRight size={20} strokeWidth={2} />
            </div>
        </div>
    </div>
  )
}

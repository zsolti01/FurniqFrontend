import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Home } from 'lucide-react'
import './CategoriesHeader.css'

export default function Header() {

  const { t } = useTranslation();

  return (
    <header className="categories-header-wrapper">
      <div className="categories-header-container">
        <nav className="categories-breadcrumb" aria-label='Breadcrumb'>
          <Link to="/" className='categories-breadcrumb-home' aria-label='Home'>
            <Home size={16} strokeWidth={2} />
          </Link>
          <span className="categories-breadcrumb-separator">/</span>
          <span className="categories-breadcrumb-current">{t('categoriesPage.title')}</span>
        </nav>

        <div className="categories-header-text">
          <h1>{t('categoriesPage.title')}</h1>
          <p>{t('categoriesPage.description1')}</p>
          <p>{t('categoriesPage.description2')}</p>
        </div>
      </div>
    </header>
  )
}

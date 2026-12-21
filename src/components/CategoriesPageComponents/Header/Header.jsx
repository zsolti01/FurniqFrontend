import { useTranslation } from 'react-i18next'
import './Header.css'

export default function Header() {

  const { t } = useTranslation();

  return (
    <div className="header">
        <h1>{t('categoriesPage.title')}</h1>
        <p>{t('categoriesPage.description1')}</p>
        <p>{t('categoriesPage.description2')}</p>
    </div>
  )
}

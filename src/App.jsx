import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainPage from './pages/MainPage/MainPage'
import CategoriesPage from './pages/CategoriesPage/CategoriesPage'
import ProductsPage from './pages/ProductsPage/ProductsPage'
import './app.css'

function App() {

  return (
    <BrowserRouter>
      <div className='app-layout'>
        <main className="main-content">
          <Routes>
            <Route path='/' element={<MainPage />} />
            <Route path='/categories' element={<CategoriesPage />} />
            <Route path='/products' element={<ProductsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './app.css'
import MainPage from './pages/MainPage/MainPage'
import CategoriesPage from './pages/CategoriesPage/CategoriesPage'

function App() {

  return (
    <BrowserRouter>
      <div className='app-layout'>
        <main className="main-content">
          <Routes>
            <Route path='/' element={<MainPage />} />
            <Route path='/categories' element={<CategoriesPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App

import { useState } from 'react'
import LandingPage from './pages/LandingPage'
import ShopPage from './pages/ShopPage'
import ContactPage from './pages/ContactPage'
import './App.css'

function App() {
  const [page, setPage] = useState('home')

  const handleNavigate = (newPage) => {
    setPage(newPage)
    window.scrollTo(0, 0)
  }

  return (
    <div className="App">
      {page === 'home' && <LandingPage onNavigate={handleNavigate} />}
      {page === 'shop' && <ShopPage onNavigate={handleNavigate} />}
      {page === 'contact' && <ContactPage onNavigate={handleNavigate} />}
    </div>
  )
}

export default App

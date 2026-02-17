import { useState } from 'react'
import './Navbar.css'

function Navbar({ onNavigate, currentPage = 'home', showRegionSelector = false, currentRegion = 'India', onRegionChange }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

    const handleMobileNav = (page) => {
        onNavigate(page)
        setIsMenuOpen(false)
    }

    return (
        <header className="navbar-container">
            <nav className="navbar">
                {/* Left: Links (Desktop) */}
                <ul className="nav-links">
                    <li>
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onNavigate('home'); }}
                            className={currentPage === 'home' ? 'active' : ''}
                        >
                            Home
                        </a>
                    </li>
                    <li>
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onNavigate('shop'); }}
                            className={currentPage === 'shop' ? 'active' : ''}
                        >
                            Shop
                        </a>
                    </li>
                    <li><a href="#">Collections</a></li>
                    <li>
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}
                            className={currentPage === 'contact' ? 'active' : ''}
                        >
                            Contact Us
                        </a>
                    </li>
                </ul>

                {/* Center: Brand Name */}
                <div className="brand">
                    <h1 onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>UNIACAUSTIC</h1>
                </div>

                {/* Right: Icons & Region Selector */}
                <div className="nav-icons">
                    {showRegionSelector && (
                        <div className="region-selector-wrapper">
                            <div className="region-select-container">
                                <span className="region-label">Region:</span>
                                <select
                                    value={currentRegion}
                                    onChange={(e) => onRegionChange(e.target.value)}
                                    className="custom-region-select"
                                >
                                    <option value="India">🇮🇳 India (₹)</option>
                                    <option value="Europe">🇪🇺 Europe (€)</option>
                                </select>
                                <svg className="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                            </div>
                        </div>
                    )}

                    {/* Bag Icon */}
                    <div className="icon-item">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" style={{ width: '22px', height: '22px', cursor: 'pointer' }}>
                            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                            <path d="M3 6h18" />
                            <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                    </div>

                    {/* User Icon */}
                    <div className="icon-item desktop-only">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" style={{ width: '22px', height: '22px', cursor: 'pointer' }}>
                            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                    </div>

                    {/* Menu Icon (shown on mobile) */}
                    <svg
                        className={`menu-toggle ${isMenuOpen ? 'open' : ''}`}
                        onClick={toggleMenu}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                    >
                        {isMenuOpen ? (
                            <>
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </>
                        ) : (
                            <>
                                <line x1="4" x2="20" y1="12" y2="12" />
                                <line x1="4" x2="20" y1="6" y2="6" />
                                <line x1="4" x2="20" y1="18" y2="18" />
                            </>
                        )}
                    </svg>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
                <ul className="mobile-nav-links">
                    <li><a href="#" onClick={(e) => { e.preventDefault(); handleMobileNav('home'); }} className={currentPage === 'home' ? 'active' : ''}>Home</a></li>
                    <li><a href="#" onClick={(e) => { e.preventDefault(); handleMobileNav('shop'); }} className={currentPage === 'shop' ? 'active' : ''}>Shop</a></li>
                    <li><a href="#" onClick={(e) => setIsMenuOpen(false)}>Collections</a></li>
                    <li><a href="#" onClick={(e) => { e.preventDefault(); handleMobileNav('contact'); }} className={currentPage === 'contact' ? 'active' : ''}>Contact Us</a></li>
                </ul>
                <div className="mobile-menu-footer">
                    <p>© 2024 UNIACAUSTIC</p>
                </div>
            </div>
        </header>
    )
}

export default Navbar

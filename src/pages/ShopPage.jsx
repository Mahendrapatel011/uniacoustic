import { useState } from 'react'
import './ShopPage.css'
import ProductCard from '../components/common/ProductCard'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const indiaProducts = [
    {
        tag: 'Handcrafted',
        colors: 4,
        name: 'Royal Teak Coffee Table',
        price: 45000,
        image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=800&auto=format&fit=crop'
    },
    {
        tag: 'Best Seller',
        colors: 2,
        name: 'Vedic Cane Chair',
        price: 3500,
        image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=800&auto=format&fit=crop'
    },
    {
        tag: 'Classic',
        colors: 3,
        name: 'Sheesham Wood Shelves',
        price: 12000,
        image: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?q=80&w=800&auto=format&fit=crop'
    },
    {
        tag: 'New Arrival',
        colors: 1,
        name: 'Ethnic Decorative Vase',
        price: 8500,
        image: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?q=80&w=800&auto=format&fit=crop'
    }
]

const europeProducts = [
    {
        tag: 'Minimalist',
        colors: 5,
        name: 'Oslo Fabric Sofa',
        price: 1299,
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop'
    },
    {
        tag: 'Industrial',
        colors: 3,
        name: 'Berlin Steel Lamp',
        price: 189,
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=800&auto=format&fit=crop'
    },
    {
        tag: 'Premium',
        colors: 2,
        name: 'Stockholm Oak Desk',
        price: 750,
        image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=800&auto=format&fit=crop'
    },
    {
        tag: 'Modern',
        colors: 4,
        name: 'Hague Glass Table',
        price: 890,
        image: 'https://images.unsplash.com/photo-1565412852796-03975560124b?q=80&w=800&auto=format&fit=crop'
    }
]

function ShopPage({ onNavigate }) {
    const [region, setRegion] = useState('India')
    const products = region === 'India' ? indiaProducts : europeProducts
    const currencySymbol = region === 'India' ? '₹' : '€'

    const bannerImg = region === 'India'
        ? 'https://images.unsplash.com/photo-1551923059-4048ca030d9c?q=80&w=1200&auto=format&fit=crop'
        : 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1200&auto=format&fit=crop'

    return (
        <div className={`shop-page-wrapper ${region.toLowerCase()}-theme`}>
            <Navbar
                onNavigate={onNavigate}
                currentPage="shop"
                showRegionSelector={true}
                currentRegion={region}
                onRegionChange={setRegion}
            />

            <main className="shop-container">
                {/* Shop Hero Section */}
                <section className="shop-banner" style={{ backgroundImage: `url(${bannerImg})` }}>
                    <div className="banner-overlay"></div>
                    <div className="banner-content">
                        <span className="region-badge">{region} Edition</span>
                        <h1>Exclusive {region} Collection</h1>
                        <p>Discover furniture that blends {region === 'India' ? 'traditional craftsmanship' : 'modern European aesthetics'} with premium quality.</p>
                    </div>
                </section>

                {/* Filters & Sorting */}
                <div className="shop-controls">
                    <div className="filter-group">
                        <button className="active">All Products</button>
                        <button>Living Room</button>
                        <button>Bedroom</button>
                        <button>Office</button>
                    </div>
                    <div className="sort-box">
                        <span>Sort by: </span>
                        <select>
                            <option>Newest</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                        </select>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="shop-grid">
                    {products.map((product, index) => (
                        <div key={index} className="shop-card-wrapper">
                            <ProductCard
                                {...product}
                                price={product.price}
                            />
                            <div className="currency-overlay">{currencySymbol}</div>
                        </div>
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    )
}

export default ShopPage

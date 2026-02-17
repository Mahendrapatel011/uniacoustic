import './Collections.css'
import ProductCard from './common/ProductCard'

const collectionsData = [
    {
        tag: 'Best Sale',
        colors: 6,
        name: 'Papillon Wally Light',
        price: 40.00,
        image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=600&auto=format&fit=crop'
    },
    {
        tag: 'Top Rated',
        colors: 3,
        name: 'Pilke Pendant Lamp',
        price: 34.00,
        image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=600&auto=format&fit=crop'
    },
    {
        tag: 'Best Price',
        colors: 1,
        name: 'Low Oak Stool',
        price: 30.00,
        image: 'https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=600&auto=format&fit=crop'
    },
    {
        tag: 'Best Price',
        colors: 1,
        name: 'Orient Pendant Lamp',
        price: 52.00,
        image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=600&auto=format&fit=crop'
    },
    {
        tag: 'Best Price',
        colors: 1,
        name: 'Grey Sofa',
        price: 76.00,
        image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=600&auto=format&fit=crop'
    },
    {
        tag: 'Best Price',
        colors: 1,
        name: 'Leather Chair',
        price: 42.00,
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop'
    }
]

function Collections() {
    return (
        <section className="collections-container">
            <div className="collections-header">
                <h2>Our Collections</h2>
                <a href="#" className="view-all-btn">
                    View All
                </a>
            </div>

            <div className="product-grid">
                {collectionsData.map((product, index) => (
                    <ProductCard key={index} {...product} />
                ))}
            </div>
        </section>
    )
}

export default Collections

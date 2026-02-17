import './BestProducts.css'
import ProductCard from './common/ProductCard'

const bestProductsData = [
    {
        tag: 'Best Sale',
        colors: 1,
        name: 'Garden Table',
        price: 39.00,
        image: 'https://images.unsplash.com/photo-1591129841117-3adfd313e34f?q=80&w=600&auto=format&fit=crop'
    },
    {
        tag: 'Top Rated',
        colors: 4,
        name: 'Food Trolley',
        price: 54.00,
        image: 'https://images.unsplash.com/photo-1591129841117-3adfd313e34f?q=80&w=600&auto=format&fit=crop'
    },
    {
        tag: 'Best Price',
        colors: 2,
        name: 'Cove Shelving Unit',
        price: 60.00,
        image: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?q=80&w=600&auto=format&fit=crop'
    }
]

function BestProducts() {
    return (
        <section className="best-products-container">
            {/* Header with Creative Line and Discount Badge */}
            <div className="best-header">
                <div className="header-text-line">
                    <h2>Shop Our Best <br /> Quality Product</h2>
                    <div className="connector-line"></div>
                </div>

                <div className="discount-badge-wrapper">
                    <div className="discount-badge">
                        <span className="percent">20%</span>
                        <span className="off">OFF</span>
                    </div>
                    <p className="discount-info">
                        On every Single <br /> Porches, Just For <br /> New users
                    </p>
                </div>
            </div>

            {/* Product Grid */}
            <div className="product-grid">
                {bestProductsData.map((product, index) => (
                    <ProductCard key={index} {...product} />
                ))}
            </div>

            {/* View All Button at Bottom */}
            <div className="best-footer">
                <a href="#" className="view-all-circle">
                    View All
                </a>
            </div>
        </section>
    )
}

export default BestProducts

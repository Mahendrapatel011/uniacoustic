import './ProductCard.css'

function ProductCard({ tag, colors, name, price, image }) {
    return (
        <div className="product-card">
            <div className="card-header">
                {tag && <span className="card-tag">{tag}</span>}
                <span className="card-colors">{colors} Colors</span>
            </div>

            <div className="card-image">
                <img src={image} alt={name} />
            </div>

            <div className="card-footer">
                <div className="product-info">
                    <h3>{name}</h3>
                    <p>${price.toFixed(2)}</p>
                </div>
                <button className="add-to-cart">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                        <path d="M3 6h18" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                </button>
            </div>
        </div>
    )
}

export default ProductCard

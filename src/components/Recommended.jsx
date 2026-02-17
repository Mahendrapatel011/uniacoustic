import './Recommended.css'

function Recommended() {
    const recommendedItems = [
        {
            title: 'Dining Room',
            image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1200&auto=format&fit=crop',
        },
        {
            title: 'Bed Room',
            image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=1200&auto=format&fit=crop',
        }
    ]

    return (
        <section className="recommended-container">
            <div className="recommended-header">
                <h2>Most Recommended Product For You!</h2>
            </div>

            <div className="recommended-grid">
                {recommendedItems.map((item, index) => (
                    <div key={index} className="recommended-card">
                        <div className="recommended-image-wrapper">
                            <img src={item.image} alt={item.title} />
                            <div className="recommended-overlay">
                                <h3 className="recommended-title">{item.title}</h3>
                                <div className="view-all-overlay">
                                    <span>View All</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Recommended

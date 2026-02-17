import './ContactSubscribe.css'

function ContactSubscribe() {
    return (
        <section className="contact-subscribe-container">
            {/* Top Banner Section */}
            <div className="talk-banner">
                <div className="talk-content">
                    <h1 className="talk-title">LET'S TALK <br /> WITH US</h1>

                    <div className="newsletter-box">
                        <div className="newsletter-header">
                            <h3>Subscribe to Our Newsletter <br /> for More Information</h3>
                        </div>
                        <div className="newsletter-body">
                            <p>Get all update about our store. Just subscribe and get all news instantly.</p>
                            <div className="email-input-wrapper">
                                <input type="email" placeholder="Enter Your Email" />
                                <button className="arrow-btn">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="9 18 15 12 9 6"></polyline>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="services-grid">
                <div className="service-card">
                    <div className="service-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path>
                            <polyline points="3.29 7 12 12 20.71 7"></polyline>
                            <line x1="12" y1="22" x2="12" y2="12"></line>
                        </svg>
                    </div>
                    <h4>Made to Order</h4>
                    <p>All Pieces made to order for you</p>
                </div>

                <div className="service-card">
                    <div className="service-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="1" y="3" width="15" height="13"></rect>
                            <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                            <circle cx="5.5" cy="18.5" r="2.5"></circle>
                            <circle cx="18.5" cy="18.5" r="2.5"></circle>
                        </svg>
                    </div>
                    <h4>Free Delivery</h4>
                    <p>Free Delivery for order Word-wide</p>
                </div>

                <div className="service-card">
                    <div className="service-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"></path>
                            <path d="M21 3v5h-5"></path>
                            <text x="9" y="15" fontSize="8" fontWeight="bold">7</text>
                        </svg>
                    </div>
                    <h4>Free Exchange</h4>
                    <p>Free Exchange on all products</p>
                </div>
            </div>
        </section>
    )
}

export default ContactSubscribe

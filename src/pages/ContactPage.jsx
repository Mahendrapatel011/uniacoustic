import './ContactPage.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function ContactPage({ onNavigate }) {
    return (
        <div className="contact-page-wrapper">
            <Navbar onNavigate={onNavigate} currentPage="contact" />

            <main className="contact-container">
                <section className="contact-hero">
                    <h1>Get in Touch</h1>
                    <p>Have a question or want to discuss a custom project? We'd love to hear from you.</p>
                </section>

                <div className="contact-grid">
                    {/* Contact Form */}
                    <div className="contact-form-card">
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>First Name</label>
                                    <input type="text" placeholder="John" />
                                </div>
                                <div className="form-group">
                                    <label>Last Name</label>
                                    <input type="text" placeholder="Doe" />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <input type="email" placeholder="john@example.com" />
                            </div>

                            <div className="form-group">
                                <label>Subject</label>
                                <select>
                                    <option>Inquiry about Products</option>
                                    <option>Shipping & Delivery</option>
                                    <option>Custom Orders</option>
                                    <option>Partnership</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Message</label>
                                <textarea placeholder="How can we help you?" rows="5"></textarea>
                            </div>

                            <button type="submit" className="submit-btn">Send Message</button>
                        </form>
                    </div>

                    {/* Contact Details */}
                    <div className="contact-info-column">
                        <div className="info-card">
                            <div className="info-icon">📍</div>
                            <div className="info-text">
                                <h3>Our Studio</h3>
                                <p>12/4, Furniture Street, Bangalore, KA, India</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="info-icon">📞</div>
                            <div className="info-text">
                                <h3>Call Us</h3>
                                <p>+91 98765 43210</p>
                                <p>+91 80 1234 5678</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="info-icon">✉️</div>
                            <div className="info-text">
                                <h3>Email Us</h3>
                                <p>hello@uniacaustic.com</p>
                                <p>support@uniacaustic.com</p>
                            </div>
                        </div>

                        <div className="social-connect">
                            <h3>Follow Us</h3>
                            <div className="social-links">
                                <a href="#">FB</a>
                                <a href="#">IG</a>
                                <a href="#">LN</a>
                                <a href="#">TW</a>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}

export default ContactPage

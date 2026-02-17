import { useState, useEffect } from 'react'
import './Testimonials.css'
import testimonialVideo from '../assets/hero.mp4'

const reviews = [
    {
        id: 1,
        title: 'Exceptional Quality and Style!',
        text: 'With Inredningsvis, she has appeared in several well-known media such as Expressen, DN, and written for GP Bostad.',
        name: 'Joushan Mehmeth',
        role: 'Web Designer',
        avatar: 'https://i.pravatar.cc/150?u=1'
    },
    {
        id: 2,
        title: 'Highly Recommended!',
        text: 'The furniture quality exceeded my expectations. The design is modern and fits perfectly in my new home.',
        name: 'Sarah Jenkins',
        role: 'Interior Architect',
        avatar: 'https://i.pravatar.cc/150?u=2'
    },
    {
        id: 3,
        title: 'Premium Experience',
        text: 'Great customer service and fast delivery. The pieces are even more beautiful in person than on the website.',
        name: 'Michael Chen',
        role: 'Product Manager',
        avatar: 'https://i.pravatar.cc/150?u=3'
    }
]

function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % reviews.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    return (
        <section className="testimonials-container">
            <div className="testimonials-card-wrapper">
                {/* Left Side: Video/Image */}
                <div className="testimonial-visual">
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="testimonial-video"
                    >
                        <source src={testimonialVideo} type="video/mp4" />
                    </video>
                    <div className="play-btn-overlay">
                        <div className="play-icon-small">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Right Side: Content */}
                <div className="testimonial-content">
                    <div className="content-inner">
                        <h2 className="testimonial-heading">Word of Our <br /> Happy Customers</h2>

                        {/* Background Decorative Cards */}
                        <div className="bg-decor-cards">
                            <div className="decor-card decor-1"></div>
                            <div className="decor-card decor-2"></div>
                        </div>

                        {/* Active Review Card */}
                        <div className="active-review-card">
                            <div className="review-body">
                                <h4>{reviews[activeIndex].title}</h4>
                                <p>{reviews[activeIndex].text}</p>
                            </div>
                            <div className="review-user">
                                <img src={reviews[activeIndex].avatar} alt={reviews[activeIndex].name} />
                                <div className="user-details">
                                    <h5>{reviews[activeIndex].name}</h5>
                                    <span>{reviews[activeIndex].role}</span>
                                </div>
                            </div>
                        </div>

                        {/* Pagination Dots */}
                        <div className="pagination-dots">
                            {reviews.map((_, idx) => (
                                <div
                                    key={idx}
                                    className={`dot ${idx === activeIndex ? 'active' : ''}`}
                                    onClick={() => setActiveIndex(idx)}
                                ></div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Testimonials

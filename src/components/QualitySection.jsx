import './QualitySection.css'
import qualityVideo from '../assets/hero.mp4' // Using same asset or user can replace with quality.mp4

function QualitySection() {
    return (
        <section className="quality-container">
            <div className="quality-header">
                <h2>Furniture Quality</h2>
            </div>

            <div className="quality-content">
                <div className="quality-text">
                    <div className="item-meta">
                        <span>(*)</span>
                        <h4>Bedside Table</h4>
                    </div>
                    <div className="item-description">
                        <h5>Things You Need To Know</h5>
                        <p>
                            There are many variations of passages of Lorem Ipsum available,
                            but the majority have suffered alteration in some form, by
                            injected humour, or randomised words.
                        </p>
                    </div>
                </div>

                <div className="quality-video-wrapper">
                    <div className="video-card">
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="side-video"
                        >
                            <source src={qualityVideo} type="video/mp4" />
                        </video>
                        {/* Play Button Overlay */}
                        <div className="play-button-overlay">
                            <div className="play-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default QualitySection

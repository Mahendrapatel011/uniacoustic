import './Hero.css'
import heroVideo from '../../assets/hero.mp4'
import Button from '../common/Button'

function Hero() {
    return (
        <section className="hero-container">
            <div className="hero-content">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="hero-video"
                >
                    <source src={heroVideo} type="video/mp4" />
                </video>

                <div className="hero-overlay">
                    <h1 className="hero-title">EXPLORE <br /> UNIACOUSTIC AND VICOUSTIC</h1>
                </div>
            </div>

            {/* Search Filter Bar - Moved Outside hero-content to prevent clipping */}
            <div className="search-bar-container">
                <div className="search-bar">
                    {/* Field: Made By */}
                    <div className="search-field">
                        <label>Made By</label>
                        <div className="select-wrapper">
                            <select defaultValue="Wood">
                                <option value="Wood">Wood</option>
                                <option value="Metal">Metal</option>
                                <option value="Glass">Glass</option>
                            </select>
                            <span className="chevron"></span>
                        </div>
                    </div>

                    {/* Field: Select Type */}
                    <div className="search-field">
                        <label>Select Type</label>
                        <div className="select-wrapper">
                            <select defaultValue="Sofa">
                                <option value="Sofa">Sofa</option>
                                <option value="Chair">Chair</option>
                                <option value="Table">Table</option>
                            </select>
                            <span className="chevron"></span>
                        </div>
                    </div>

                    {/* Field: Price */}
                    <div className="search-field">
                        <label>Price</label>
                        <div className="select-wrapper">
                            <select defaultValue="129-359">
                                <option value="129-359">$129 - $359</option>
                                <option value="359-999">$359 - $999</option>
                                <option value="999+">$999+</option>
                            </select>
                            <span className="chevron"></span>
                        </div>
                    </div>

                    {/* Search Button */}
                    <div className="search-action">
                        <Button variant="primary" className="hero-search-btn">
                            Search
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero

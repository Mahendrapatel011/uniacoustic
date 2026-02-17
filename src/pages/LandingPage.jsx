import Navbar from '../components/Navbar'
import Hero from '../components/Hero/Hero'
import Collections from '../components/Collections'
import QualitySection from '../components/QualitySection'
import BestProducts from '../components/BestProducts'
import Recommended from '../components/Recommended'
import ContactSubscribe from '../components/ContactSubscribe'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'

function LandingPage({ onNavigate }) {
    return (
        <div className="landing-page">
            <Navbar onNavigate={onNavigate} currentPage="home" />
            <main>
                <Hero />
                <Collections />
                <Recommended />
                <QualitySection />
                <BestProducts />
                <ContactSubscribe />
                <Testimonials />
            </main>

            <Footer />
        </div>
    )
}

export default LandingPage

import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Services } from '../components/Services'
import { Categories } from '../components/Categories'
import { RepairSteps } from '../components/RepairSteps'
import { Perks } from '../components/Perks'
import { ContactCta } from '../components/ContactCta'
import { Footer } from '../components/Footer'
import './landingPage.css'

export const LandingPage = () => {
  return (
    <div className="landing">
      <Navbar />
      <Hero />
      <Services />
      <Categories />
      <RepairSteps />
      <Perks />
      <ContactCta />
      <Footer />
    </div>
  )
}
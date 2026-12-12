import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Care from './components/Care'
import Quote from './components/Quote'
import HowItWorks from './components/HowItWorks'
import Approach from './components/Approach'
import Team from './components/Team'
import Stories from './components/Stories'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import MobileBar from './components/MobileBar'

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Care />
        <Quote />
        <HowItWorks />
        <Approach />
        <Team />
        <Stories />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}

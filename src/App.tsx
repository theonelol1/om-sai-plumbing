import Header from './components/Header'
import HeroSection from './components/HeroSection'
import ServicesSection from './components/ServicesSection'
import AboutSection from './components/AboutSection'
import HowItWorks from './components/HowItWorks'
import WhyChooseUs from './components/WhyChooseUs'
import FAQSection from './components/FAQSection'
import TestimonialsSection from './components/TestimonialsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import FloatingContactButtons from './components/FloatingContactButtons'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#17212B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#0868D7] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <HowItWorks />
        <WhyChooseUs />
        <FAQSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingContactButtons />
    </div>
  )
}

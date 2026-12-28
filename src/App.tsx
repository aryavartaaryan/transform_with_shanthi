import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Seo from './components/Seo'
import Home from './pages/Home'
import About from './pages/About'
import ServicesIndex from './pages/ServicesIndex'
import ServiceDetail from './pages/ServiceDetail'
import MyApproach from './pages/MyApproach'
import Testimonials from './pages/Testimonials'
import QA from './pages/QA'
import Journal from './pages/Journal'
import JournalArticle from './pages/JournalArticle'
import Contact from './pages/Contact'
import BookCall from './pages/BookCall'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfUse from './pages/TermsOfUse'
import RefundPolicy from './pages/RefundPolicy'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Seo />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesIndex />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/approach" element={<MyApproach />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/qa" element={<QA />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<JournalArticle />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-call" element={<BookCall />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfUse />} />
          <Route path="/refund" element={<RefundPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

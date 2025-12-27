import Hero from '@/components/Hero';
import PortfolioGallery from '@/components/PortfolioGallery';
import VideoPortfolio from '@/components/VideoPortfolio';
import About from '@/components/About';
import Services from '@/components/Services';
import BookingForm from '@/components/BookingForm';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <PortfolioGallery />
      <VideoPortfolio />
      <About />
      <Services />
      <BookingForm />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}

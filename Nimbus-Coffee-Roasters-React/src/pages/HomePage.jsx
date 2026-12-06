import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import FeaturedProducts from '../components/FeaturedProducts';
import BrewTip from '../components/BrewTip';
import TestimonialsSection from '../components/TestimonialsSection';
import LocationHours from '../components/LocationHours';
import NewsletterSignup from '../components/NewsletterSignup';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <FeaturedProducts />
      <BrewTip />
      <TestimonialsSection />
      <LocationHours />
      <NewsletterSignup />
    </>
  );
}

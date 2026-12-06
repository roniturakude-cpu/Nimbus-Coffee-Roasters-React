import AboutSection from '../components/AboutSection';
import LocationHours from '../components/LocationHours';
import TestimonialsSection from '../components/TestimonialsSection';

export default function AboutPage() {
  return (
    <>
      <AboutSection showHeadingAsH1 />
      <TestimonialsSection />
      <LocationHours />
    </>
  );
}


import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import IdentificationSection from '../components/IdentificationSection';
import RecommendationSection from '../components/RecommendationSection';
import FeedbackSection from '../components/FeedbackSection';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <IdentificationSection />
      <RecommendationSection />
      <FeedbackSection />
      <Footer />
    </div>
  );
};

export default Index;

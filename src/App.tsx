import './i18n/i18n';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './sections/HeroSection';
import FeaturesSection from './sections/FeaturesSection';
import ClassificationSection from './sections/ClassificationSection';
import OrgansSection from './sections/OrgansSection';
import NutritionSection from './sections/NutritionSection';
import ReproductionSection from './sections/ReproductionSection';
import QuizSection from './sections/QuizSection';

function App() {
  return (
    <div className="min-h-screen bg-[#0f1a0f] text-[#f5f0e8] overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ClassificationSection />
        <OrgansSection />
        <NutritionSection />
        <ReproductionSection />
        <QuizSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;

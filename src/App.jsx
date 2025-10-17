import Navigation from "./components/Navigation";
import AboutSection from "./components/AboutSection";
import Contact from "./components/Contact";
import FeaturedMovieSection from "./components/FeaturedMovieSection";
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import NewsLetterSection from './components/NewsLetterSection';
import NewsSection from './components/NewsSection';

function App() {
  return (
    <>
      <div className="bg-gray-900 text-white min-h-screen w-full box-border overflow-x-hidden">
        <Navigation />
        <HeroSection />
        <FeaturedMovieSection />
        <AboutSection />
        <NewsSection />
        <Contact />
        <NewsLetterSection/>
        <Footer/>
      </div>
    </>
  );
}

export default App;

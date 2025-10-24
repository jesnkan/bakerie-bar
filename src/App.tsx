import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import MostLoved from './components/MostLoved';
import AboutSection from './components/AboutSection';

function App() {
  return (
    <div className="min-h-screen bg-[#F5EFE7]">
      <Header />
      <Hero />
      <Categories />
      <MostLoved />
      <AboutSection />
    </div>
  );
}

export default App;

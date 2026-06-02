import TrailBackground from './components/TrailBackground';
import Hero from './sections/Hero';
import Education from './sections/Education';
import Publications from './sections/Publications';
import Patents from './sections/Patents';
import Footer from './sections/Footer';

function App() {
  return (
    <div
      className="relative min-h-screen w-full"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      {/* Background Effect */}
      <TrailBackground />

      {/* Content */}
      <div className="relative" style={{ zIndex: 1 }}>
        <Hero />
        <Education />
        <Publications />
        <Patents />
        <Footer />
      </div>
    </div>
  );
}

export default App;

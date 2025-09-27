import Hero from './components/Hero.tsx';
import About from './components/About.tsx';
import Services from './components/Services.tsx';
import Doctors from './components/Doctors.tsx';
import Testimonials from './components/Testimonials.tsx';
import Stats from './components/Stats.tsx';
import Gallery from './components/Gallery.tsx';
import WorkingHours from './components/WorkingHours.tsx';
import Contact from './components/Contact.tsx';
import Footer from './components/Footer.tsx';

const App = () => {
  return (
    <div className="bg-white text-gray-800 antialiased overflow-x-hidden">
      <main>
        <Hero />
        <About />
        <Doctors />
        <Gallery />
        <Testimonials />
        <Services />
        <Stats />
        <WorkingHours />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;

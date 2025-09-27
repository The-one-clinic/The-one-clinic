import Logo from './Logo';
import { contactInfo } from '../constants';

const Hero = () => {
  return (
    <section id="home" className="bg-brand-dark min-h-screen flex flex-col items-center justify-center text-white text-center p-8 overflow-hidden">
      <div className="flex flex-col items-center justify-center space-y-8">
        <div style={{ animationDelay: '0.1s' }} className="animate-fade-in-up opacity-0">
          <Logo className="w-48 h-48 md:w-56 md:h-56" loading="eager" />
        </div>
        <h1 
          style={{ animationDelay: '0.3s' }} 
          className="text-4xl md:text-5xl font-extrabold tracking-tight animate-fade-in-up opacity-0">
          ذا ون .. عناية بمفهوم آخر
        </h1>
        <p 
          style={{ animationDelay: '0.5s' }}
          className="max-w-md text-lg text-gray-300 animate-fade-in-up opacity-0">
            وجهتكم الأولى لصحة الفم والأسنان في بريدة، حيث تلتقي الخبرة بالتكنولوجيا لابتسامة مثالية.
        </p>
        <a
          href={`https://wa.me/${contactInfo.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ animationDelay: '0.7s' }}
          className="bg-brand-accent text-white font-bold py-4 px-10 rounded-full text-lg btn-3d animate-fade-in-up opacity-0"
        >
          احجز موعد الآن
        </a>
      </div>
    </section>
  );
};

export default Hero;
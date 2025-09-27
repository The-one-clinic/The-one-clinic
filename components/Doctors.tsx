import { doctors } from '../constants';
import ProgressiveImage from './ProgressiveImage';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Doctors = () => {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="doctors" className="py-20 bg-gray-50" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className={`text-center mb-12 animated-section ${isVisible ? 'visible' : ''}`}>
          <h2 className="text-4xl font-bold text-brand-dark">فريقنا الطبي</h2>
          <p className="text-gray-600 mt-4 text-lg">نخبة من الأطباء والاستشاريين في خدمتكم.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-lg shadow-xl overflow-hidden text-center group transform hover:-translate-y-2 transition-transform duration-300 animated-section ${isVisible ? 'visible' : ''}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`h-64 w-full overflow-hidden ${doctor.isScreenshot ? 'bg-white' : ''}`}>
                  <ProgressiveImage 
                    src={doctor.image} 
                    alt={doctor.name} 
                    loading="lazy"
                    className={`w-full h-full ${doctor.isScreenshot ? 'object-contain' : 'object-cover'} object-center group-hover:scale-105 transition-transform duration-300`} 
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-brand-dark">{doctor.name}</h3>
                  <p className="text-brand-accent mt-1 font-semibold">{doctor.specialty}</p>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Doctors;
import { ReactNode } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const services: { title: string; description: string; icon: ReactNode }[] = [
    { 
        title: 'رعاية متقدمة', 
        description: 'نقدم خطط علاجية متكاملة باستخدام أفضل الممارسات الطبية.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    { 
        title: 'أجهزة حديثة', 
        description: 'نستخدم أحدث التقنيات والأجهزة لضمان دقة العلاج وراحة المرضى.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
        )
    },
    { 
        title: 'متابعة شخصية', 
        description: 'نهتم بكل مريض على حدة ونوفر متابعة مستمرة لضمان أفضل النتائج.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        )
    },
    { 
        title: 'تجربة فاخرة', 
        description: 'بيئة عيادة مصممة لتوفير أقصى درجات الراحة والرفاهية لمرضانا.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-12v4m-2-2h4m5 12v4m-2-2h4M17 3l4 4M3 17l4 4M17 17l4-4M3 7l4-4" />
            </svg>
        )
    },
];

const Services = () => {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="services" className="py-20 bg-white" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className={`text-center mb-12 animated-section ${isVisible ? 'visible' : ''}`}>
          <h2 className="text-4xl font-bold text-brand-dark">خدماتنا المتميزة</h2>
          <p className="text-gray-600 mt-4 text-lg">نلتزم بتقديم أعلى مستويات الرعاية لكم ولعائلتكم.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`bg-gray-50 p-8 rounded-lg shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center transform animated-section ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="text-brand-accent mb-4 inline-block">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-brand-dark mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
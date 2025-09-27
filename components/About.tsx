import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const About = () => {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.2 });

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div 
        ref={sectionRef} 
        className={`container mx-auto px-6 text-center animated-section ${isVisible ? 'visible' : ''}`}
      >
        <h2 className="text-4xl font-bold text-brand-dark mb-6">من نحن</h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
          في عيادة ذا ون، نجمع بين الخبرة العريقة وأحدث التقنيات لنقدم لكم تجربة علاجية فريدة من نوعها. رؤيتنا هي أن نكون الخيار الأول للرعاية الصحية الفاخرة في منطقة القصيم، مع التزامنا بأعلى معايير الجودة والاهتمام الشخصي بكل مراجع.
        </p>
      </div>
    </section>
  );
};

export default About;
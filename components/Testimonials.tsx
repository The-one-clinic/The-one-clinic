import { memo } from 'react';
import { testimonials } from '../constants';

const StarIcon = memo(({ className }: { className?: string }) => (
    <svg className={`w-5 h-5 ${className}`} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
));
StarIcon.displayName = 'StarIcon';

const Testimonials = () => {
  // Duplicate testimonials for seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-brand-dark">آراء عملائنا</h2>
          <p className="text-gray-600 mt-4 text-lg">فخورون بثقتكم ونسعى دائماً لتقديم الأفضل.</p>
        </div>
        
        <div className="group relative h-[500px] max-w-3xl mx-auto overflow-hidden rounded-2xl shadow-inner bg-white/50 ring-1 ring-gray-200 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]">
          <div
            className="animate-scroll-vertical group-hover:[animation-play-state:paused] space-y-6 p-6"
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 relative overflow-hidden">
                <div className="absolute -top-4 -right-4 text-9xl text-brand-accent opacity-10 font-serif z-0">
                    &ldquo;
                </div>
                <div className="relative z-10">
                    <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-brand-accent text-white rounded-full flex items-center justify-center text-xl font-bold shadow-sm">
                            {testimonial.name.charAt(0)}
                        </div>
                        <div className="ms-4">
                            <h4 className="font-bold text-brand-dark text-lg">{testimonial.name}</h4>
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                            </div>
                        </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed text-md">
                        {testimonial.text}
                    </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
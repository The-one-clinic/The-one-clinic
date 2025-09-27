import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const ClockIcon = () => (
    <svg className="w-16 h-16 text-brand-accent group-hover:animate-spin" style={{ animationDuration: '3s' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const WorkingHours = () => {
    const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.3 });

    const schedule = [
        {
            dayAr: 'السبت - الأربعاء',
            dayEn: 'Saturday - Wednesday',
            time: '02:00 PM - 10:00 PM',
            closed: false
        },
        {
            dayAr: 'الخميس',
            dayEn: 'Thursday',
            time: '12:00 PM - 08:00 PM',
            closed: false
        },
        {
            dayAr: 'الجمعة',
            dayEn: 'Friday',
            time: 'مغلق',
            closed: true
        }
    ];

    return (
        <section id="hours" className="py-20 bg-white">
            <div ref={sectionRef} className="container mx-auto px-6 flex flex-col items-center">
                <div className={`text-center mb-12 animated-section ${isVisible ? 'visible' : ''}`}>
                    <h2 className="text-4xl font-bold text-brand-dark">مواعيد العمل</h2>
                    <p className="text-gray-600 mt-4 text-lg">نسعد باستقبالكم في الأوقات التالية.</p>
                </div>
                <div className={`max-w-3xl w-full bg-gray-50 rounded-2xl shadow-2xl p-8 md:p-12 transform transition-all duration-500 group hover:shadow-brand-accent/20 hover:shadow-lg animated-section ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '200ms' }}>
                    <div className="flex justify-center mb-8">
                        <ClockIcon />
                    </div>
                    <div className="space-y-6">
                        {schedule.map((item, index) => (
                            <div
                                key={index}
                                className={`flex flex-col sm:flex-row justify-between items-center py-4 border-b border-gray-200 last:border-b-0 gap-4 text-center sm:text-right transition-all duration-500 hover:bg-teal-50/50 rounded-md px-4 animated-section ${isVisible ? 'visible' : ''}`}
                                style={{ transitionDelay: `${300 + index * 200}ms` }}
                            >
                                <div>
                                    <p className="text-xl md:text-2xl font-bold text-brand-dark">{item.dayAr}</p>
                                    <p className="text-md text-gray-500">{item.dayEn}</p>
                                </div>
                                <p className={`text-xl md:text-2xl font-bold tracking-wider ${item.closed ? 'text-red-600' : 'text-brand-accent'}`} dir="ltr">{item.time}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WorkingHours;
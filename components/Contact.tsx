import { memo, useState, useEffect, ReactNode } from 'react';
import { contactInfo } from '../constants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

type ContactButtonProps = { 
    href: string; 
    icon: ReactNode; 
    title: string; 
    subtitle: string; 
    isLtr?: boolean;
    anchorBrandClasses: string;
    iconDivBrandClasses: string;
};

const ContactButton = memo(({ href, icon, title, subtitle, isLtr = false, anchorBrandClasses, iconDivBrandClasses }: ContactButtonProps) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-1 border border-transparent transition-all duration-300 group flex items-center space-x-4 space-x-reverse ${anchorBrandClasses}`}
    >
        <div className={`bg-gray-100 rounded-full p-4 transition-colors duration-300 ${iconDivBrandClasses}`}>
            {icon}
        </div>
        <div className="flex-1">
            <h4 className="font-bold text-gray-800 text-lg">{title}</h4>
            <p 
                className="text-gray-500 font-semibold tracking-wide"
                dir={isLtr ? 'ltr' : undefined}
            >
                {subtitle}
            </p>
        </div>
    </a>
));
ContactButton.displayName = 'ContactButton';


const Contact = () => {
  const [currentMapUrl, setCurrentMapUrl] = useState('');
  const highResMapUrl = contactInfo.mapImageUrl;
  const placeholderMapUrl = 'data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==';

  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  useEffect(() => {
    setCurrentMapUrl(placeholderMapUrl);
    const img = new Image();
    img.src = highResMapUrl;
    img.onload = () => {
        setCurrentMapUrl(highResMapUrl);
    };
  }, [highResMapUrl]);

  return (
    <section id="contact" className="py-20 bg-gray-50" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className={`text-center mb-12 animated-section ${isVisible ? 'visible' : ''}`}>
          <h2 className="text-4xl font-extrabold text-gray-900 pointer-events-none">تواصل معنا</h2>
          <p className="text-gray-600 mt-4 text-lg">نحن هنا للإجابة على جميع استفساراتكم وحجز مواعيدكم.</p>
        </div>

        <div className={`grid grid-cols-1 lg:grid-cols-5 gap-12 items-center animated-section ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '200ms' }}>
            {/* Contact Buttons */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                <div
                    className="bg-white rounded-2xl p-6 shadow-lg border border-transparent flex items-center space-x-4 space-x-reverse cursor-default"
                >
                    <div className="bg-gray-100 text-sky-600 rounded-full p-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    </div>
                    <div className="flex-1">
                        <h4 className="font-bold text-gray-800 text-lg">اتصل بنا</h4>
                        <p 
                            className="text-gray-500 font-semibold tracking-wide"
                            dir='ltr'
                        >
                            {contactInfo.phone}
                        </p>
                    </div>
                </div>

                <ContactButton
                    href={`https://wa.me/${contactInfo.whatsapp}`}
                    icon={<svg role="img" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><title>WhatsApp</title><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.24-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>}
                    title="واتساب"
                    subtitle="احجز موعدك الآن"
                    anchorBrandClasses="hover:border-green-500"
                    iconDivBrandClasses="text-green-500 group-hover:bg-green-500 group-hover:text-white"
                />
                
                <ContactButton
                    href={`https://instagram.com/${contactInfo.instagram}`}
                    icon={<svg role="img" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><title>Instagram</title><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.314.935 20.644.523 19.86.227 19.094-.069 18.223-.27 16.947-.328 15.667-.385 15.26-.399 12-.399h.083zM12 1.802c3.2 0 3.582.012 4.85.07 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.268.07 1.65.07 4.85s-.013 3.582-.07 4.85c-.052 1.17-.248 1.805-.413 2.227a3.487 3.487 0 0 1-.896 1.382c-.42.419-.82.679-1.381.896-.422.164-1.057.36-2.227.413-1.268.057-1.65.07-4.85.07s-3.582-.013-4.85-.07c-1.17-.052-1.805-.248-2.227-.413a3.493 3.493 0 0 1-1.382-.896 3.487 3.487 0 0 1-.896-1.382c-.164-.422-.36-1.057-.413-2.227-.057-1.268-.07-1.65-.07-4.85s.013-3.582.07-4.85c.052-1.17.248-1.805.413-2.227.217-.562.477-.96.896-1.382.419-.42.819-.679 1.381-.896.422-.164 1.057-.36 2.227-.413C8.418 1.814 8.8 1.802 12 1.802zm0 4.232a5.968 5.968 0 1 0 0 11.936 5.968 5.968 0 0 0 0-11.936zM12 16.226a4.226 4.226 0 1 1 0-8.452 4.226 4.226 0 0 1 0 8.452zm6.336-8.417a1.448 1.448 0 1 0 0 2.896 1.448 1.448 0 0 0 0-2.896z"/></svg>}
                    title="انستغرام"
                    subtitle={`@${contactInfo.instagram}`}
                    anchorBrandClasses="hover:border-pink-500"
                    iconDivBrandClasses="text-pink-500 group-hover:bg-pink-500 group-hover:text-white"
                />
                 <ContactButton
                    href={contactInfo.snapchatLink}
                    icon={<img src="https://res.cloudinary.com/dk7xc62f3/image/upload/v1721312389/15707923_wz2zi6.png" alt="Snapchat logo" className="h-8 w-8" />}
                    title="سناب شات"
                    subtitle={`@${contactInfo.snapchat}`}
                    anchorBrandClasses="hover:border-yellow-300"
                    iconDivBrandClasses="group-hover:bg-yellow-300"
                />
                <ContactButton
                    href={contactInfo.tiktokLink}
                    icon={<img src="https://res.cloudinary.com/dk7xc62f3/image/upload/v1721312389/tiktok-icon-free-png_yjpeni.png" alt="TikTok logo" className="h-8 w-8" />}
                    title="تيك توك"
                    subtitle={`@${contactInfo.tiktok}`}
                    anchorBrandClasses="hover:border-black"
                    iconDivBrandClasses="group-hover:bg-black"
                />
            </div>

            {/* Map */}
            <div className="lg:col-span-3 h-96 lg:h-[500px] w-full">
                 <a href={contactInfo.mapShareLink} target="_blank" rel="noopener noreferrer" className="block w-full h-full rounded-2xl shadow-2xl overflow-hidden relative group">
                    <div
                        className="absolute inset-0 bg-cover bg-center transition-all duration-500 group-hover:scale-105"
                        style={{ 
                            backgroundImage: `url(${currentMapUrl})`,
                            filter: currentMapUrl === placeholderMapUrl ? 'blur(8px)' : 'none',
                         }}
                        aria-label="صورة خريطة توضيحية للموقع"
                    ></div>
                    <div className="absolute inset-0 bg-gray-900/50 group-hover:bg-gray-900/30 transition-all duration-300 flex flex-col items-center justify-center text-white p-4 text-center">
                        <div className="p-4 rounded-full bg-white/20 mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        </div>
                        <h3 className="text-2xl font-bold">موقعنا على الخريطة</h3>
                        <p className="mt-2 text-lg font-light">انقر هنا للحصول على الاتجاهات</p>
                    </div>
                </a>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
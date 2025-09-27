import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white py-12">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center mb-6">
          <Logo className="w-24 h-24" />
        </div>
        <p className="text-2xl font-bold mb-4">
          ذا ون .. عناية بمفهوم آخر
        </p>
        <div className="border-t border-gray-700 mt-8 pt-6">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} عيادة ذا ون. جميع الحقوق محفوظة.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Made by ENG/ Nader Yasser
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
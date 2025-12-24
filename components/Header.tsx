
import React, { useState, useEffect } from 'react';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'Menu', 'Locations', 'About'];

  return (
    <nav className={`fixed w-full z-50 top-0 transition-all duration-500 ${scrolled || mobileMenuOpen ? 'bg-smash-red shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group relative z-50">
            <div className="w-10 h-10 bg-crisp-white rounded-smash flex items-center justify-center text-smash-red font-display text-2xl pt-1 shadow-lg transform -rotate-3 group-hover:rotate-0 transition-transform">
              M
            </div>
            <span className="font-oswald font-bold text-2xl tracking-wide text-white uppercase italic">
              Mert's<span className="text-primary not-italic">Burger</span>
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-white/80 hover:text-primary px-3 py-2 rounded-md text-sm font-oswald font-bold uppercase tracking-wider transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-1 text-white/90">
              <span className="material-icons-round text-sm">phone</span>
              <span className="text-sm font-bold font-oswald tracking-wide">+1 (234) 567 89 00</span>
            </div>
            <button className="bg-primary text-smash-red hover:bg-white hover:text-smash-red px-6 py-2.5 rounded-smash font-oswald font-bold text-sm uppercase tracking-wider shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
              Order Now
            </button>
          </div>

          <div className="md:hidden relative z-50">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-white hover:bg-white/10 transition-colors"
            >
              <span className="material-icons-round text-3xl">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-smash-red z-40 flex flex-col items-center justify-center transition-all duration-500 md:hidden ${mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        <div className="flex flex-col items-center space-y-8">
          {navItems.map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              className="text-white text-4xl font-display uppercase tracking-tighter hover:text-primary transition-colors"
            >
              {item}
            </a>
          ))}
          <div className="pt-8">
            <button className="bg-primary text-smash-red px-10 py-4 rounded-smash font-oswald font-bold text-xl uppercase tracking-widest shadow-2xl">
              Order Now
            </button>
          </div>
          <div className="flex items-center gap-1 text-white/60 font-oswald uppercase tracking-widest text-sm pt-4">
            <span className="material-icons-round text-sm">phone</span>
            <span>+1 (234) 567 89 00</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

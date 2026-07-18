import { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { NAV_LINKS } from '../data';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-blue/95 backdrop-blur-md shadow-lg border-b border-brand-gold/20 py-3'
          : 'bg-gradient-to-b from-brand-blue/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand Name */}
          <a
            id="nav-logo"
            href="https://jason-edworthy.co.uk/"
            className="flex items-center group"
          >
            <img
              src="https://jason-edworthy.co.uk/wp-content/uploads/2025/06/Jason-Edworthy-Party-Wall.png"
              alt="Jason Edworthy Party Wall Surveyors"
              referrerPolicy="no-referrer"
              className="h-12 sm:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6">
            {NAV_LINKS.filter(link => link.name !== 'Home' && link.name !== 'Contact').map((link) => (
              <a
                key={link.name}
                id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                href={link.url}
                className="font-sans text-sm font-medium text-slate-200 hover:text-brand-gold transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:height-[1px] after:bg-brand-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Section */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              id="nav-cta-contact"
              href="https://jason-edworthy.co.uk/contact/"
              className="bg-brand-gold hover:bg-brand-gold-dark text-brand-blue font-sans font-semibold text-xs tracking-wider uppercase px-4 py-2.5 rounded-sm transition-all duration-300 shadow-md hover:shadow-brand-gold/20 hover:-translate-y-0.5"
            >
              Enquire Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-300 hover:text-white hover:bg-brand-navy-light focus:outline-none transition-colors duration-200"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div
        id="mobile-menu-drawer"
        className={`lg:hidden fixed inset-0 top-[60px] bg-brand-blue/98 border-t border-brand-gold/20 z-40 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="px-4 pt-4 pb-8 space-y-3 shadow-inner h-full overflow-y-auto">
          <div className="py-2 border-b border-slate-700/50 mb-4">
            <span className="text-xs font-mono tracking-widest text-brand-gold uppercase">Navigation Menu</span>
          </div>
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              id={`mobile-nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
              href={link.url}
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between px-3 py-3 rounded-md text-base font-medium text-slate-200 hover:text-brand-gold hover:bg-brand-navy-light/50 transition-all duration-200"
            >
              <span>{link.name}</span>
              <ChevronRight className="h-4 w-4 text-brand-gold/60" />
            </a>
          ))}

          {/* Mobile Phone & CTA */}
          <div className="pt-6 mt-6 border-t border-slate-700/50 space-y-4">
            <a
              id="mobile-menu-cta-contact"
              href="https://jason-edworthy.co.uk/contact/"
              onClick={() => setIsOpen(false)}
              className="block text-center w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue font-sans font-bold text-sm uppercase py-3 rounded-md shadow-md transition-all"
            >
              Request Free Consultation
            </a>
            <div className="text-center pt-2">
              <span className="text-[10px] text-slate-400 font-mono">Faculty of Party Wall Surveyors Members</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

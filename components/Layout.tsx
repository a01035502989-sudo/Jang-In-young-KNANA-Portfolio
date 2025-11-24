import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800">
      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-navy-800 text-white p-1.5 rounded-sm">
                <Globe size={24} />
              </div>
              <span className={`text-2xl font-serif font-bold tracking-tight ${isScrolled || isMenuOpen ? 'text-navy-900' : 'text-white'}`}>
                KNANA
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium tracking-wide transition-colors duration-200 hover:text-gold-500 ${
                    location.pathname === item.path 
                      ? 'text-gold-500 font-bold' 
                      : (isScrolled ? 'text-gray-700' : 'text-gray-200')
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-md focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="text-navy-900" />
              ) : (
                <Menu className={isScrolled ? 'text-navy-900' : 'text-white'} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-lg transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible h-0 overflow-hidden'}`}>
          <div className="px-4 pt-2 pb-6 space-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-3 py-3 text-base font-medium rounded-md hover:bg-gray-50 hover:text-navy-800 ${
                  location.pathname === item.path ? 'text-gold-600 bg-gray-50' : 'text-gray-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-navy-900 text-white py-12 border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Globe className="text-gold-500" size={24} />
                <span className="text-xl font-serif font-bold text-white">KNANA</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                경남뉴스통신은 진실된 눈으로 세상을 읽고,<br />
                사람과 지역을 잇는 디지털 미디어 플랫폼입니다.
              </p>
            </div>
            
            <div>
              <h3 className="text-gold-500 font-bold text-sm uppercase tracking-wider mb-4">Contact Us</h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 text-gray-500" />
                  <span>경상남도 창원시 성산구 중앙대로 123<br />KNANA 빌딩 5층</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-gray-500" />
                  <span>055-123-4567</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-gray-500" />
                  <span>press@knana.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-gold-500 font-bold text-sm uppercase tracking-wider mb-4">Navigation</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                {NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="border-t border-navy-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} KNANA News Agency. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-gray-300">Privacy Policy</a>
              <a href="#" className="hover:text-gray-300">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import logoMeg from '@/assets/logo-meg.png';

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container-custom mx-auto">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center">
            <img src={logoMeg} alt="Minute Eye Glasses Logo" className="h-16 w-auto" />
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-minute-blue font-medium">
              Accueil
            </Link>
            <Link to="/shop" className="text-gray-700 hover:text-minute-blue font-medium">
              Boutique
            </Link>
            <Link to="/maintenance" className="text-gray-700 hover:text-minute-blue font-medium">
              Maintenance
            </Link>
            <Link to="/custom" className="text-gray-700 hover:text-minute-blue font-medium">
              Personnalisation
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" size="sm">
              Se connecter
            </Button>
            <Button className="bg-minute-blue hover:bg-minute-blue/90" size="sm">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Panier (0)
            </Button>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-minute-blue"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 bg-white animate-fade-in">
            <Link
              to="/"
              className="block py-2 px-4 text-sm text-gray-700 hover:bg-gray-100"
              onClick={() => setIsMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link
              to="/shop"
              className="block py-2 px-4 text-sm text-gray-700 hover:bg-gray-100"
              onClick={() => setIsMenuOpen(false)}
            >
              Boutique
            </Link>
            <Link
              to="/maintenance"
              className="block py-2 px-4 text-sm text-gray-700 hover:bg-gray-100"
              onClick={() => setIsMenuOpen(false)}
            >
              Maintenance
            </Link>
            <Link
              to="/custom"
              className="block py-2 px-4 text-sm text-gray-700 hover:bg-gray-100"
              onClick={() => setIsMenuOpen(false)}
            >
              Personnalisation
            </Link>
            <div className="flex space-x-4 mt-4 px-4">
              <Button variant="outline" size="sm" className="text-sm w-full">
                Se connecter
              </Button>
              <Button className="bg-minute-blue hover:bg-minute-blue/90 text-sm w-full">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Panier
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;

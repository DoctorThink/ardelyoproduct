import React, { useState } from "react";
import { Link } from "react-router-dom";
import { navItems } from "../nav-items";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-white text-black">
      <header className="bg-black text-white py-4 sticky top-0 z-50">
        <nav className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold">Ardelyo Product</Link>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
            <ul className="hidden md:flex space-x-6">
              {navItems.map((item) => (
                <motion.li key={item.to} whileHover={{ scale: 1.1 }}>
                  <Link to={item.to} className="hover:text-gray-300 transition-colors duration-300">
                    {item.title}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
          {isMenuOpen && (
            <ul className="mt-4 space-y-2">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="block py-2 hover:bg-gray-800 transition-colors duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </header>
      <main className="flex-grow">{children}</main>
      <footer className="bg-black text-white py-6">
        <div className="container mx-auto text-center px-4">
          <motion.img 
            src="/logo.svg" 
            alt="Ardelyo Product Logo" 
            className="h-12 mx-auto mb-4 invert"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 1 }}
          />
          <div className="flex justify-center space-x-4 mb-4">
            <motion.a 
              href="https://instagram.com/ardelyoproduct" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
            >
              <img src="/instagram-icon.svg" alt="Instagram" className="h-6 w-6 invert" />
            </motion.a>
          </div>
          <p className="mb-2">ardelyoproduct@gmail.com</p>
          <p>&copy; Ardelyo Products 2022</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

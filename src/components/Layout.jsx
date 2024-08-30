import React, { useState } from "react";
import { Link } from "react-router-dom";
import { navItems } from "../nav-items";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      <header className="bg-transparent backdrop-blur-md py-4 sticky top-0 z-50">
        <nav className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-neon-blue">Ardelyo Product</Link>
            <div className="md:hidden">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-neon-blue"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.button>
            </div>
            <ul className="hidden md:flex space-x-6">
              {navItems.map((item) => (
                <motion.li key={item.to} whileHover={{ scale: 1.1 }}>
                  <Link to={item.to} className="text-neon-blue hover:text-neon-pink transition-colors duration-300">
                    {item.title}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
          <AnimatePresence>
            {isMenuOpen && (
              <motion.ul
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mt-4 space-y-2"
              >
                {navItems.map((item) => (
                  <motion.li
                    key={item.to}
                    whileHover={{ scale: 1.05 }}
                    className="glass p-2 rounded-lg"
                  >
                    <Link
                      to={item.to}
                      className="block py-2 text-neon-blue hover:text-neon-pink transition-colors duration-300"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.title}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </nav>
      </header>
      <main className="flex-grow">{children}</main>
      <footer className="bg-transparent backdrop-blur-md py-6">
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
              className="text-neon-pink"
            >
              <img src="/instagram-icon.svg" alt="Instagram" className="h-6 w-6 invert" />
            </motion.a>
          </div>
          <p className="mb-2 text-neon-blue">ardelyoproduct@gmail.com</p>
          <p className="text-neon-green">&copy; Ardelyo Products 2024</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

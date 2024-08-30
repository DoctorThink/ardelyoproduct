import React, { useState } from "react";
import { Link } from "react-router-dom";
import { navItems } from "../nav-items";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <header className="bg-black/50 backdrop-blur-md py-4 sticky top-0 z-50 border-b border-white/10">
        <nav className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-white">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                Ardelyo
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-gray-400"
              >
                Product
              </motion.span>
            </Link>
            <div className="md:hidden">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.button>
            </div>
            <ul className="hidden md:flex space-x-6">
              {navItems.map((item) => (
                <motion.li key={item.to} whileHover={{ scale: 1.1 }}>
                  <Link 
                    to={item.to} 
                    className="text-white hover:text-gray-300 transition-colors duration-300 relative group"
                  >
                    {item.title}
                    <motion.span
                      className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"
                      layoutId="underline"
                    />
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
                    className="glass p-2 rounded-lg backdrop-blur-md border border-white/10"
                  >
                    <Link
                      to={item.to}
                      className="block py-2 text-white hover:text-gray-300 transition-colors duration-300"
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
      <footer className="bg-black/50 backdrop-blur-md py-6 border-t border-white/10">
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
              className="text-white"
            >
              <img src="/instagram-icon.svg" alt="Instagram" className="h-6 w-6 invert" />
            </motion.a>
          </div>
          <p className="mb-2 text-white">ardelyoproduct@gmail.com</p>
          <p className="text-gray-400">&copy; Ardelyo Products 2024</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

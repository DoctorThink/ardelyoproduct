import { Link } from "react-router-dom";
import { navItems } from "../nav-items";
import { motion } from "framer-motion";

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-neon-blue to-neon-purple text-white">
      <header className="glass py-4 sticky top-0 z-50">
        <nav className="container mx-auto">
          <ul className="flex justify-center space-x-6">
            {navItems.map((item) => (
              <motion.li key={item.to} whileHover={{ scale: 1.1 }}>
                <Link to={item.to} className="hover:text-neon-green transition-colors duration-300">
                  {item.title}
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>
      </header>
      <main className="flex-grow">{children}</main>
      <footer className="glass py-6">
        <div className="container mx-auto text-center">
          <motion.img 
            src="/logo.svg" 
            alt="Ardelyo Product Logo" 
            className="h-12 mx-auto mb-4"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 1 }}
          />
          <div className="flex justify-center space-x-4 mb-4">
            <motion.a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
            >
              <img src="/instagram-icon.svg" alt="Instagram" className="h-6 w-6" />
            </motion.a>
          </div>
          <p className="mb-2 text-neon-green">ardelyoproduct@gmail.com</p>
          <p>&copy; Ardelyo Products 2022</p>
          <p className="mt-2">Designed with <span className="text-neon-pink animate-pulse">❤️</span></p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

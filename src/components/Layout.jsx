import { Link } from "react-router-dom";
import { navItems } from "../nav-items";

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <header className="bg-gray-900 py-4">
        <nav className="container mx-auto">
          <ul className="flex justify-center space-x-6">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-gray-300">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className="flex-grow">{children}</main>
      <footer className="bg-gray-800 py-6">
        <div className="container mx-auto text-center">
          <img src="/logo.svg" alt="Ardelyo Product Logo" className="h-8 mx-auto mb-4" />
          <div className="flex justify-center space-x-4 mb-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <img src="/instagram-icon.svg" alt="Instagram" className="h-6 w-6" />
            </a>
          </div>
          <p className="mb-2">ardelyoproduct@gmail.com</p>
          <p>&copy; Ardelyo Products 2022</p>
          <p className="mt-2">Designed with ❤️</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
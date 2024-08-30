import { HomeIcon, InfoIcon, PackageIcon, ShoppingBagIcon, LightbulbIcon, LeafIcon } from "lucide-react";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Products from "./pages/Products.jsx";
import Shop from "./pages/Shop.jsx";
import Experiment from "./pages/Experiment.jsx";
import Triloka from "./pages/Triloka.jsx";

/**
 * Central place for defining the navigation items. Used for navigation components and routing.
 */
export const navItems = [
  {
    title: "Beranda",
    to: "/",
    icon: <HomeIcon className="h-5 w-5 text-neon-blue" />,
    page: <Home />,
  },
  {
    title: "Tentang Kami",
    to: "/about",
    icon: <InfoIcon className="h-5 w-5 text-neon-pink" />,
    page: <About />,
  },
  {
    title: "Produk",
    to: "/products",
    icon: <PackageIcon className="h-5 w-5 text-neon-green" />,
    page: <Products />,
  },
  {
    title: "Toko",
    to: "/shop",
    icon: <ShoppingBagIcon className="h-5 w-5 text-neon-purple" />,
    page: <Shop />,
  },
  {
    title: "Eksperimen",
    to: "/experiment",
    icon: <LightbulbIcon className="h-5 w-5 text-neon-blue" />,
    page: <Experiment />,
  },
  {
    title: "Triloka",
    to: "/triloka",
    icon: <LeafIcon className="h-5 w-5 text-neon-green" />,
    page: <Triloka />,
  },
];

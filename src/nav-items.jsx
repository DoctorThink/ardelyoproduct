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
    title: "Home",
    to: "/",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <Home />,
  },
  {
    title: "About Us",
    to: "/about",
    icon: <InfoIcon className="h-4 w-4" />,
    page: <About />,
  },
  {
    title: "Products",
    to: "/products",
    icon: <PackageIcon className="h-4 w-4" />,
    page: <Products />,
  },
  {
    title: "Shop",
    to: "/shop",
    icon: <ShoppingBagIcon className="h-4 w-4" />,
    page: <Shop />,
  },
  {
    title: "Experiment",
    to: "/experiment",
    icon: <LightbulbIcon className="h-4 w-4" />,
    page: <Experiment />,
  },
  {
    title: "Triloka",
    to: "/triloka",
    icon: <LeafIcon className="h-4 w-4" />,
    page: <Triloka />,
  },
];

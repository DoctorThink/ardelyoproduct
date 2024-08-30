import { HomeIcon, InfoIcon, PackageIcon, ShoppingBagIcon, LightbulbIcon, LeafIcon } from "lucide-react";
import React from "react";

const LazyHome = React.lazy(() => import("./pages/Home.jsx"));
const LazyAbout = React.lazy(() => import("./pages/About.jsx"));
const LazyProducts = React.lazy(() => import("./pages/Products.jsx"));
const LazyShop = React.lazy(() => import("./pages/Shop.jsx"));
const LazyExperiment = React.lazy(() => import("./pages/Experiment.jsx"));
const LazyTriloka = React.lazy(() => import("./pages/Triloka.jsx"));

/**
 * Central place for defining the navigation items. Used for navigation components and routing.
 */
export const navItems = [
  {
    title: "Beranda",
    to: "/",
    icon: <HomeIcon className="h-5 w-5 text-white" />,
    component: LazyHome,
  },
  {
    title: "Tentang Kami",
    to: "/about",
    icon: <InfoIcon className="h-5 w-5 text-white" />,
    component: LazyAbout,
  },
  {
    title: "Produk",
    to: "/products",
    icon: <PackageIcon className="h-5 w-5 text-white" />,
    component: LazyProducts,
  },
  {
    title: "Toko",
    to: "/shop",
    icon: <ShoppingBagIcon className="h-5 w-5 text-white" />,
    component: LazyShop,
  },
  {
    title: "Eksperimen",
    to: "/experiment",
    icon: <LightbulbIcon className="h-5 w-5 text-white" />,
    component: LazyExperiment,
  },
  {
    title: "Triloka",
    to: "/triloka",
    icon: <LeafIcon className="h-5 w-5 text-white" />,
    component: LazyTriloka,
  },
];

import React from "react";
import Layout from "../components/Layout";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Smartphone, Cpu, Shirt, Watch } from "lucide-react";

const ProductCategory = ({ title, description, link, icon: Icon }) => (
  <motion.div 
    className="mb-6 sm:mb-8 bg-black p-4 sm:p-6 rounded-xl shadow-lg border border-white/10 backdrop-blur-lg"
    whileHover={{ scale: 1.03 }}
    transition={{ duration: 0.2 }}
  >
    <div className="flex items-center justify-center mb-4">
      <Icon className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
    </div>
    <h2 className="text-xl sm:text-2xl font-bold mb-2 text-white">{title}</h2>
    <p className="mb-4 text-sm sm:text-base text-gray-300">{description}</p>
    <Link to={link} className="inline-flex items-center bg-white text-black px-3 sm:px-4 py-1 sm:py-2 rounded-full text-sm sm:text-base hover:bg-gray-200 transition-colors">
      Pelajari Lebih Lanjut
      <ArrowRight className="ml-2 h-3 w-3 sm:h-4 sm:w-4" />
    </Link>
  </motion.div>
);

const Products = () => {
  return (
    <Layout>
      <div className="container mx-auto py-8 sm:py-12 px-4 bg-black min-h-screen">
        <motion.h1 
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-center text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Produk Kami
        </motion.h1>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <ProductCategory
            title="Aplikasi"
            description="LYO AI: Asisten AI Sekolah Anda yang Bertenaga."
            link="https://preview--lyo-ai-designs-04.gptengineer.run/"
            icon={Smartphone}
          />
          
          <ProductCategory
            title="Teknologi"
            description="Jelajahi solusi teknologi canggih yang dirancang untuk meningkatkan kehidupan sehari-hari."
            link="#"
            icon={Cpu}
          />
          
          <ProductCategory
            title="Pakaian"
            description="Ekspresikan diri Anda dengan lini pakaian unik dan bergaya kami."
            link="#"
            icon={Shirt}
          />
          
          <ProductCategory
            title="Aksesoris"
            description="Lengkapi penampilan Anda dengan koleksi aksesoris inovatif kami."
            link="#"
            icon={Watch}
          />
        </motion.div>
      </div>
    </Layout>
  );
};

export default Products;

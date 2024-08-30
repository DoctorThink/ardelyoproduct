import React from "react";
import Layout from "../components/Layout";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Smartphone, Cpu, Shirt, Watch } from "lucide-react";

const ProductCategory = ({ title, description, link, icon: Icon }) => (
  <motion.div 
    className="bg-black p-6 rounded-xl shadow-lg border border-white/10 backdrop-blur-lg flex flex-col items-center text-center"
    whileHover={{ scale: 1.03 }}
    transition={{ duration: 0.2 }}
  >
    <Icon className="w-16 h-16 text-white mb-4" />
    <h2 className="text-2xl font-bold mb-3 text-white">{title}</h2>
    <p className="mb-4 text-gray-300">{description}</p>
    <Link 
      to={link} 
      className="mt-auto inline-flex items-center bg-white text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors"
    >
      Pelajari Lebih Lanjut
      <ArrowRight className="ml-2 h-4 w-4" />
    </Link>
  </motion.div>
);

const Products = () => {
  return (
    <Layout>
      <div className="bg-black min-h-screen">
        <div className="container mx-auto py-12 px-4">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold mb-12 text-center text-white"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Produk Kami
          </motion.h1>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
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
      </div>
    </Layout>
  );
};

export default Products;

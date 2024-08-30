import React from "react";
import Layout from "../components/Layout";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ProductCategory = ({ title, description, link, image }) => (
  <motion.div 
    className="mb-8 bg-gray-100 p-6 rounded-lg shadow-md"
    whileHover={{ scale: 1.05 }}
    transition={{ duration: 0.3 }}
  >
    <img src={image} alt={title} className="w-full h-48 object-cover mb-4 rounded-md" />
    <h2 className="text-2xl font-bold mb-2 text-black">{title}</h2>
    <p className="mb-4 text-gray-700">{description}</p>
    <Link to={link} className="bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800 transition-colors">
      Pelajari Lebih Lanjut
    </Link>
  </motion.div>
);

const Products = () => {
  return (
    <Layout>
      <div className="container mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-8 text-center text-black">Produk Kami</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ProductCategory
            title="Aplikasi"
            description="LYO AI: Asisten AI Sekolah Anda yang Bertenaga."
            link="https://preview--lyo-ai-designs-04.gptengineer.run/"
            image="/app-image.jpg"
          />
          
          <ProductCategory
            title="Teknologi (Segera Hadir)"
            description="Jelajahi solusi teknologi canggih yang dirancang untuk meningkatkan kehidupan sehari-hari."
            link="#"
            image="/tech-image.jpg"
          />
          
          <ProductCategory
            title="Pakaian (Segera Hadir)"
            description="Ekspresikan diri Anda dengan lini pakaian unik dan bergaya kami."
            link="#"
            image="/apparel-image.jpg"
          />
          
          <ProductCategory
            title="Aksesoris (Segera Hadir)"
            description="Lengkapi penampilan Anda dengan koleksi aksesoris inovatif kami."
            link="#"
            image="/accessories-image.jpg"
          />
        </div>
      </div>
    </Layout>
  );
};

export default Products;

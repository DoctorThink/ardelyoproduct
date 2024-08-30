import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 bg-gradient-to-b from-gray-900 to-black">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass p-8 rounded-lg shadow-lg max-w-3xl w-full"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-neon-blue animate-glow">ArdelyoPlus</h1>
          <p className="text-xl md:text-2xl mb-8 text-neon-pink">Generasi Terbaru Berkarya</p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/products"
              className="bg-neon-blue text-black px-8 py-3 rounded-full text-lg font-semibold hover:bg-neon-pink transition-colors shadow-lg hover:shadow-xl inline-block"
            >
              Jelajahi Produk Kami
            </Link>
          </motion.div>
        </motion.div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
          <InfoCard
            title="Aplikasi Inovatif"
            description="Temukan aplikasi canggih kami yang dirancang untuk memberdayakan generasi berikutnya."
            icon="🚀"
          />
          <InfoCard
            title="Teknologi Berkelanjutan"
            description="Jelajahi solusi teknologi ramah lingkungan kami untuk masa depan yang lebih cerah."
            icon="🌱"
          />
          <InfoCard
            title="Pemberdayaan Kreatif"
            description="Lepaskan potensi Anda dengan alat dan sumber daya kami untuk inovator muda."
            icon="💡"
          />
        </div>
      </div>
    </Layout>
  );
};

const InfoCard = ({ title, description, icon }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="glass p-6 rounded-lg shadow-md text-white"
  >
    <motion.div 
      className="text-4xl mb-4"
      animate={{ rotate: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
    >
      {icon}
    </motion.div>
    <h3 className="text-xl font-semibold mb-2 text-neon-green">{title}</h3>
    <p className="text-neon-blue">{description}</p>
  </motion.div>
);

export default Home;

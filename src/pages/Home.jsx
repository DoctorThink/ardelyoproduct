import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Leaf, Lightbulb } from "lucide-react";

const Home = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 bg-black">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass p-8 rounded-2xl shadow-2xl max-w-4xl w-full border border-white/10"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
              Ardelyo
            </span>
            <span className="text-white">Plus</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300">Generasi Terbaru Berkarya</p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/products"
              className="bg-white text-black px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-200 transition-colors shadow-lg hover:shadow-xl inline-flex items-center"
            >
              Jelajahi Produk Kami
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </motion.div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
          <InfoCard
            title="Aplikasi Inovatif"
            description="Temukan aplikasi canggih kami yang dirancang untuk memberdayakan generasi berikutnya."
            icon={<Zap className="h-8 w-8 text-white" />}
          />
          <InfoCard
            title="Teknologi Berkelanjutan"
            description="Jelajahi solusi teknologi ramah lingkungan kami untuk masa depan yang lebih cerah."
            icon={<Leaf className="h-8 w-8 text-white" />}
          />
          <InfoCard
            title="Pemberdayaan Kreatif"
            description="Lepaskan potensi Anda dengan alat dan sumber daya kami untuk inovator muda."
            icon={<Lightbulb className="h-8 w-8 text-white" />}
          />
        </div>
      </div>
    </Layout>
  );
};

const InfoCard = ({ title, description, icon }) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    className="glass p-6 rounded-xl shadow-lg text-white border border-white/10 backdrop-blur-lg"
  >
    <motion.div 
      className="mb-4"
      initial={{ rotate: 0 }}
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
    >
      {icon}
    </motion.div>
    <h3 className="text-xl font-semibold mb-2 text-white">{title}</h3>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

export default Home;

import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Leaf, Lightbulb } from "lucide-react";

const Home = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
        <div className="container mx-auto px-4 py-12 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-20"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                Ardelyo
              </span>
              <span>Plus</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">Generasi Terbaru Berkarya</p>
            <Link
              to="/products"
              className="bg-white text-black px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-200 transition-colors shadow-lg hover:shadow-xl inline-flex items-center"
            >
              Jelajahi Produk Kami
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <InfoCard
              title="Aplikasi Inovatif"
              description="Temukan aplikasi canggih kami yang dirancang untuk memberdayakan generasi berikutnya."
              icon={<Zap className="h-8 w-8 md:h-10 md:w-10" />}
            />
            <InfoCard
              title="Teknologi Berkelanjutan"
              description="Jelajahi solusi teknologi ramah lingkungan kami untuk masa depan yang lebih cerah."
              icon={<Leaf className="h-8 w-8 md:h-10 md:w-10" />}
            />
            <InfoCard
              title="Pemberdayaan Kreatif"
              description="Lepaskan potensi Anda dengan alat dan sumber daya kami untuk inovator muda."
              icon={<Lightbulb className="h-8 w-8 md:h-10 md:w-10" />}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

const InfoCard = ({ title, description, icon }) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    className="glass p-6 rounded-xl shadow-lg border border-white/10 backdrop-blur-lg flex flex-col items-center text-center"
  >
    <motion.div 
      className="mb-4 text-white"
      initial={{ rotate: 0 }}
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
    >
      {icon}
    </motion.div>
    <h3 className="text-xl font-semibold mb-3">{title}</h3>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

export default Home;

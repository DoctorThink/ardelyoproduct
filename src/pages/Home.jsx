import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 bg-white">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gray-100 p-8 rounded-lg shadow-lg"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-black">ArdelyoPlus</h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-700">Generasi Terbaru Berkarya</p>
          <Link
            to="/products"
            className="bg-black text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform duration-300"
          >
            Jelajahi Produk Kami
          </Link>
        </motion.div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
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
    className="bg-gray-100 p-6 rounded-lg shadow-md text-black"
  >
    <div className="text-4xl mb-4">{icon}</div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-700">{description}</p>
  </motion.div>
);

export default Home;

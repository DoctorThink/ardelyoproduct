import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 bg-gradient-to-br from-neon-blue to-neon-purple">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass p-12 rounded-3xl"
        >
          <h1 className="text-6xl font-bold mb-4 text-white animate-glow">ArdelyoPlus</h1>
          <p className="text-2xl mb-8 text-neon-green">Where Innovation Meets Empowerment</p>
          <Link
            to="/products"
            className="bg-neon-pink text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-opacity-80 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform duration-300"
          >
            Explore Our Universe
          </Link>
        </motion.div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <InfoCard
            title="Innovative Apps"
            description="Discover our cutting-edge applications designed to empower the next generation."
            icon="🚀"
          />
          <InfoCard
            title="Sustainable Tech"
            description="Explore our eco-friendly technology solutions for a brighter future."
            icon="🌱"
          />
          <InfoCard
            title="Creative Empowerment"
            description="Unleash your potential with our tools and resources for young innovators."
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
    className="glass p-6 rounded-xl text-white"
  >
    <div className="text-4xl mb-4">{icon}</div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p>{description}</p>
  </motion.div>
);

export default Home;

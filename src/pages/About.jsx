import Layout from "../components/Layout";
import { motion } from "framer-motion";

const About = () => {
  return (
    <Layout>
      <div className="container mx-auto py-12 px-4">
        <motion.div 
          className="flex flex-col md:flex-row glass p-8 rounded-3xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="md:w-1/2 pr-8">
            <h1 className="text-4xl font-bold mb-6 text-neon-pink">Ardelyo Product</h1>
            <p className="mb-4 text-white">
              Ardelyo Product was born from a spark of inspiration – a belief in the boundless potential of young minds. Founded on December 22nd, 2022, by Ardellio, our mission is to empower the next generation with innovative tools and solutions that unlock their creativity and drive positive change.
            </p>
            <p className="text-white">
              We envision a world where technology becomes a catalyst for youth empowerment, where every young person has the resources and support to transform their ideas into reality.
            </p>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0">
            <motion.img 
              src="/vision-image.jpg" 
              alt="Ardelyo's Vision" 
              className="w-full h-auto rounded-xl shadow-lg"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </motion.div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <InfoCard
            title="Our Mission"
            description="To empower young minds with innovative tools and solutions that unlock their creativity and drive positive change."
            icon="🚀"
          />
          <InfoCard
            title="Our Vision"
            description="A world where technology catalyzes youth empowerment, enabling every young person to transform their ideas into reality."
            icon="🌟"
          />
          <InfoCard
            title="Our Values"
            description="Innovation, Empowerment, Sustainability, and Creativity are at the core of everything we do."
            icon="💖"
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
    <h3 className="text-xl font-semibold mb-2 text-neon-green">{title}</h3>
    <p>{description}</p>
  </motion.div>
);

export default About;

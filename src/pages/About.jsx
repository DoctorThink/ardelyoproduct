import React from "react";
import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { Zap, Globe, Heart } from "lucide-react";

const About = () => {
  return (
    <Layout>
      <div className="container mx-auto py-12 px-4 bg-black text-white">
        <motion.div 
          className="flex flex-col md:flex-row glass p-8 rounded-2xl shadow-2xl border border-white/20 backdrop-blur-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="md:w-1/2 pr-8">
            <h1 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">Ardelyo Product</h1>
            <p className="mb-4 text-gray-300 leading-relaxed">
              Ardelyo Product adalah perusahaan visioner yang mendedikasikan diri untuk menciptakan solusi inovatif yang memberdayakan generasi muda. Dengan slogan "Generasi Terbaru Berkarya", kami berkomitmen untuk menyediakan teknologi canggih yang memungkinkan anak muda mencapai potensi penuh mereka di era digital.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Kami membayangkan masa depan di mana setiap ide brilian dapat diwujudkan melalui teknologi. Ardelyo Product berdiri di garis depan revolusi ini, memadukan kreativitas dengan inovasi untuk membentuk dunia yang lebih baik.
            </p>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0 relative">
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl opacity-20"
              animate={{ 
                scale: [1, 1.05, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 10, 
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
            <motion.img 
              src="/vision-image.jpg" 
              alt="Visi Ardelyo" 
              className="w-full h-full object-cover rounded-2xl shadow-2xl relative z-10"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </motion.div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <InfoCard
            title="Misi Kami"
            description="Memberdayakan generasi muda dengan teknologi mutakhir, membuka pintu kreativitas tanpa batas."
            icon={<Zap className="w-10 h-10" />}
          />
          <InfoCard
            title="Visi Kami"
            description="Menciptakan ekosistem global di mana inovasi teknologi menjadi kunci pemberdayaan dan perubahan positif."
            icon={<Globe className="w-10 h-10" />}
          />
          <InfoCard
            title="Nilai-Nilai Kami"
            description="Inovasi tanpa henti, pemberdayaan inklusif, keberlanjutan, dan kreativitas tanpa batas."
            icon={<Heart className="w-10 h-10" />}
          />
        </div>
      </div>
    </Layout>
  );
};

const InfoCard = ({ title, description, icon }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="glass p-6 rounded-xl shadow-2xl border border-white/20 backdrop-blur-lg"
  >
    <motion.div 
      className="text-blue-400 mb-4"
      animate={{ 
        y: [0, -10, 0],
        rotate: [0, 5, -5, 0]
      }}
      transition={{ 
        duration: 5, 
        repeat: Infinity,
        repeatType: "reverse"
      }}
    >
      {icon}
    </motion.div>
    <h3 className="text-2xl font-semibold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">{title}</h3>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

export default About;

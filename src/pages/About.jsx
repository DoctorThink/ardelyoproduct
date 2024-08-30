import React from "react";
import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { Zap, Globe, Heart, Cpu, Rocket, Users, Code, Lightbulb, Target } from "lucide-react";

const About = () => {
  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white">
        <div className="container mx-auto py-12 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="glass p-8 md:p-12 rounded-3xl shadow-2xl border border-white/20 backdrop-blur-lg mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
              Ardelyo Product
            </h1>
            <p className="text-lg md:text-xl mb-4 text-gray-300 leading-relaxed">
              Ardelyo Product adalah perusahaan visioner yang mendedikasikan diri untuk menciptakan solusi inovatif yang memberdayakan generasi muda. Dengan slogan "Generasi Terbaru Berkarya", kami berkomitmen untuk menyediakan teknologi canggih yang memungkinkan anak muda mencapai potensi penuh mereka di era digital.
            </p>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              Kami membayangkan masa depan di mana setiap ide brilian dapat diwujudkan melalui teknologi. Ardelyo Product berdiri di garis depan revolusi ini, memadukan kreativitas dengan inovasi untuk membentuk dunia yang lebih baik.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <InfoCard
              title="Misi Kami"
              description="Memberdayakan generasi muda dengan teknologi mutakhir, membuka pintu kreativitas tanpa batas."
              icon={<Rocket className="w-12 h-12 md:w-16 md:h-16" />}
            />
            <InfoCard
              title="Visi Kami"
              description="Menciptakan ekosistem global di mana inovasi teknologi menjadi kunci pemberdayaan dan perubahan positif."
              icon={<Globe className="w-12 h-12 md:w-16 md:h-16" />}
            />
            <InfoCard
              title="Nilai-Nilai Kami"
              description="Inovasi tanpa henti, pemberdayaan inklusif, keberlanjutan, dan kreativitas tanpa batas."
              icon={<Heart className="w-12 h-12 md:w-16 md:h-16" />}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              Keunggulan Kami
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <FeatureCard icon={<Cpu />} title="Teknologi Mutakhir" />
              <FeatureCard icon={<Users />} title="Fokus Pengguna" />
              <FeatureCard icon={<Code />} title="Inovasi Berkelanjutan" />
              <FeatureCard icon={<Lightbulb />} title="Kreativitas Tanpa Batas" />
              <FeatureCard icon={<Zap />} title="Kinerja Tinggi" />
              <FeatureCard icon={<Target />} title="Solusi Tepat Sasaran" />
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

const InfoCard = ({ title, description, icon }) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    className="glass p-6 rounded-2xl shadow-2xl border border-white/20 backdrop-blur-lg flex flex-col items-center text-center"
  >
    <motion.div
      className="text-white mb-4"
      animate={{
        y: [0, -5, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        repeatType: "reverse",
      }}
    >
      {icon}
    </motion.div>
    <h3 className="text-2xl font-semibold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
      {title}
    </h3>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

const FeatureCard = ({ icon, title }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="glass p-4 rounded-xl shadow-lg border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center text-center"
  >
    <motion.div
      className="text-white mb-3 text-3xl"
      animate={{
        rotateY: [0, 360],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        repeatType: "loop",
      }}
    >
      {icon}
    </motion.div>
    <h4 className="text-lg font-semibold text-white">{title}</h4>
  </motion.div>
);

export default About;

import React, { useEffect, useRef } from "react";
import Layout from "../components/Layout";
import { motion, useAnimation, useInView } from "framer-motion";
import { Zap, Globe, Heart, Cpu, Rocket, Users, Code, Lightbulb, Target } from "lucide-react";

const About = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref);

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  const bubbleVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white overflow-hidden">
        <div className="container mx-auto py-16 px-4 relative">
          <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
            className="glass p-12 rounded-3xl shadow-2xl border border-white/20 backdrop-blur-lg relative overflow-hidden"
          >
            <BubbleBackground />
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-7xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-gray-500 animate-glow"
            >
              Ardelyo Product
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-2xl mb-6 text-gray-300 leading-relaxed"
            >
              Ardelyo Product adalah perusahaan visioner yang mendedikasikan diri untuk menciptakan solusi inovatif yang memberdayakan generasi muda. Dengan slogan "Generasi Terbaru Berkarya", kami berkomitmen untuk menyediakan teknologi canggih yang memungkinkan anak muda mencapai potensi penuh mereka di era digital.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-2xl text-gray-300 leading-relaxed"
            >
              Kami membayangkan masa depan di mana setiap ide brilian dapat diwujudkan melalui teknologi. Ardelyo Product berdiri di garis depan revolusi ini, memadukan kreativitas dengan inovasi untuk membentuk dunia yang lebih baik.
            </motion.p>
          </motion.div>

          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12">
            <InfoCard
              title="Misi Kami"
              description="Memberdayakan generasi muda dengan teknologi mutakhir, membuka pintu kreativitas tanpa batas."
              icon={<Rocket className="w-16 h-16" />}
              variants={bubbleVariants}
            />
            <InfoCard
              title="Visi Kami"
              description="Menciptakan ekosistem global di mana inovasi teknologi menjadi kunci pemberdayaan dan perubahan positif."
              icon={<Globe className="w-16 h-16" />}
              variants={bubbleVariants}
            />
            <InfoCard
              title="Nilai-Nilai Kami"
              description="Inovasi tanpa henti, pemberdayaan inklusif, keberlanjutan, dan kreativitas tanpa batas."
              icon={<Heart className="w-16 h-16" />}
              variants={bubbleVariants}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-24"
          >
            <h2 className="text-5xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              Keunggulan Kami
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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

const BubbleBackground = () => (
  <>
    {[...Array(20)].map((_, index) => (
      <motion.div
        key={index}
        className="absolute rounded-full mix-blend-overlay filter blur-xl opacity-10"
        style={{
          width: Math.random() * 100 + 50,
          height: Math.random() * 100 + 50,
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          background: `radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)`,
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
          x: [0, Math.random() * 40 - 20, 0],
          y: [0, Math.random() * 40 - 20, 0],
        }}
        transition={{
          duration: Math.random() * 5 + 5,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
    ))}
  </>
);

const InfoCard = ({ title, description, icon, variants }) => (
  <motion.div
    variants={variants}
    initial="hidden"
    animate="visible"
    whileHover={{ scale: 1.05 }}
    className="glass p-8 rounded-2xl shadow-2xl border border-white/20 backdrop-blur-lg relative overflow-hidden"
  >
    <motion.div
      className="absolute -top-10 -left-10 w-40 h-40 bg-white rounded-full mix-blend-overlay filter blur-xl opacity-20"
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.2, 0.3, 0.2],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        repeatType: "reverse",
      }}
    />
    <motion.div
      className="text-white mb-6"
      animate={{
        y: [0, -10, 0],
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
    <h3 className="text-3xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
      {title}
    </h3>
    <p className="text-xl text-gray-300">{description}</p>
  </motion.div>
);

const FeatureCard = ({ icon, title }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="glass p-6 rounded-xl shadow-lg border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center text-center"
  >
    <motion.div
      className="text-white mb-4 text-4xl"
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
    <h4 className="text-xl font-semibold text-white">{title}</h4>
  </motion.div>
);

export default About;

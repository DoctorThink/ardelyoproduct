import React, { useEffect, useRef } from "react";
import Layout from "../components/Layout";
import { motion, useAnimation, useInView } from "framer-motion";
import { Zap, Globe, Heart } from "lucide-react";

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
      <div className="min-h-screen bg-black text-white overflow-hidden">
        <div className="container mx-auto py-16 px-4 relative">
          <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 },
            }}
            transition={{ duration: 0.5 }}
            className="glass p-8 rounded-3xl shadow-2xl border border-white/20 backdrop-blur-lg relative overflow-hidden"
          >
            <motion.div
              className="absolute -top-20 -left-20 w-40 h-40 bg-white rounded-full mix-blend-overlay filter blur-xl opacity-20"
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
              className="absolute -bottom-20 -right-20 w-60 h-60 bg-gray-200 rounded-full mix-blend-overlay filter blur-xl opacity-20"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
            <h1 className="text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 animate-pulse">
              Ardelyo Product
            </h1>
            <p className="text-xl mb-6 text-gray-300 leading-relaxed">
              Ardelyo Product adalah perusahaan visioner yang mendedikasikan diri untuk menciptakan solusi inovatif yang memberdayakan generasi muda. Dengan slogan "Generasi Terbaru Berkarya", kami berkomitmen untuk menyediakan teknologi canggih yang memungkinkan anak muda mencapai potensi penuh mereka di era digital.
            </p>
            <p className="text-xl text-gray-300 leading-relaxed">
              Kami membayangkan masa depan di mana setiap ide brilian dapat diwujudkan melalui teknologi. Ardelyo Product berdiri di garis depan revolusi ini, memadukan kreativitas dengan inovasi untuk membentuk dunia yang lebih baik.
            </p>
          </motion.div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <InfoCard
              title="Misi Kami"
              description="Memberdayakan generasi muda dengan teknologi mutakhir, membuka pintu kreativitas tanpa batas."
              icon={<Zap className="w-12 h-12" />}
              variants={bubbleVariants}
            />
            <InfoCard
              title="Visi Kami"
              description="Menciptakan ekosistem global di mana inovasi teknologi menjadi kunci pemberdayaan dan perubahan positif."
              icon={<Globe className="w-12 h-12" />}
              variants={bubbleVariants}
            />
            <InfoCard
              title="Nilai-Nilai Kami"
              description="Inovasi tanpa henti, pemberdayaan inklusif, keberlanjutan, dan kreativitas tanpa batas."
              icon={<Heart className="w-12 h-12" />}
              variants={bubbleVariants}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

const InfoCard = ({ title, description, icon, variants }) => (
  <motion.div
    variants={variants}
    initial="hidden"
    animate="visible"
    whileHover={{ scale: 1.05 }}
    className="glass p-8 rounded-2xl shadow-2xl border border-white/20 backdrop-blur-lg relative overflow-hidden"
  >
    <motion.div
      className="absolute -top-10 -left-10 w-20 h-20 bg-white rounded-full mix-blend-overlay filter blur-lg opacity-20"
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.2, 0.3, 0.2],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        repeatType: "reverse",
      }}
    />
    <motion.div
      className="text-white mb-4"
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
    <h3 className="text-2xl font-semibold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
      {title}
    </h3>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

export default About;

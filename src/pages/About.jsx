import React from "react";
import Layout from "../components/Layout";
import { motion } from "framer-motion";

const About = () => {
  return (
    <Layout>
      <div className="container mx-auto py-12 px-4">
        <motion.div 
          className="flex flex-col md:flex-row glass p-8 rounded-lg shadow-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="md:w-1/2 pr-8">
            <h1 className="text-4xl font-bold mb-6 text-white text-shadow">Ardelyo Product</h1>
            <p className="mb-4 text-gray-300">
              Ardelyo Product adalah perusahaan dinamis yang berdedikasi untuk menciptakan produk dan solusi inovatif yang memberdayakan generasi muda. Didorong oleh slogan "Generasi Terbaru Berkarya", kami berkomitmen untuk menyediakan alat dan sumber daya yang dibutuhkan oleh anak muda untuk mencapai potensi penuh mereka.
            </p>
            <p className="text-gray-300">
              Ardelyo Product bermimpi menciptakan dunia di mana kaum muda menjadi pendorong perubahan positif, diberdayakan oleh teknologi dan didorong oleh kreativitas. Kami percaya bahwa setiap pikiran muda memiliki potensi untuk berinovasi, berkolaborasi, dan memberikan dampak yang langgeng bagi dunia.
            </p>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0">
            <motion.img 
              src="/vision-image.jpg" 
              alt="Visi Ardelyo" 
              className="w-full h-auto rounded-lg shadow-md"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </motion.div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <InfoCard
            title="Misi Kami"
            description="Memberdayakan pikiran muda dengan alat dan solusi inovatif yang membuka kreativitas mereka dan mendorong perubahan positif."
            icon="🚀"
          />
          <InfoCard
            title="Visi Kami"
            description="Dunia di mana teknologi menjadi katalis pemberdayaan pemuda, memungkinkan setiap anak muda mengubah ide mereka menjadi kenyataan."
            icon="🌟"
          />
          <InfoCard
            title="Nilai-Nilai Kami"
            description="Inovasi, Pemberdayaan, Keberlanjutan, dan Kreativitas adalah inti dari segala yang kami lakukan."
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
    className="glass p-6 rounded-lg shadow-md text-white"
  >
    <motion.div 
      className="text-4xl mb-4"
      animate={{ rotate: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
    >
      {icon}
    </motion.div>
    <h3 className="text-xl font-semibold mb-2 text-shadow">{title}</h3>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

export default About;

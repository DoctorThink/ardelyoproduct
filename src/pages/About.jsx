import Layout from "../components/Layout";

const About = () => {
  return (
    <Layout>
      <div className="container mx-auto py-12 px-4">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 pr-8">
            <h1 className="text-4xl font-bold mb-6">Ardelyo Product</h1>
            <p className="mb-4">
              Ardelyo Product was born from a spark of inspiration – a belief in the boundless potential of young minds. Founded on December 22nd, 2022, by Ardellio, our mission is to empower the next generation with innovative tools and solutions that unlock their creativity and drive positive change.
            </p>
            <p>
              We envision a world where technology becomes a catalyst for youth empowerment, where every young person has the resources and support to transform their ideas into reality.
            </p>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0">
            <img src="/vision-image.jpg" alt="Ardelyo's Vision" className="w-full h-auto" />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default About;
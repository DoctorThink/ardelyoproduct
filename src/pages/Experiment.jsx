import Layout from "../components/Layout";

const Experiment = () => {
  return (
    <Layout>
      <div className="container mx-auto py-12 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Have a Game-Changing Idea?</h1>
        <p className="text-xl mb-8">
          Experiment with Ardelyo is our open invitation to collaborate, innovate, and shape the future of technology. Share your ideas, join our community, and turn your vision into reality.
        </p>
        <a
          href="#"
          className="bg-white text-black px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-200 transition-colors"
        >
          Join the Movement
        </a>
      </div>
    </Layout>
  );
};

export default Experiment;
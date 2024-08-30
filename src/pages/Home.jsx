import { Link } from "react-router-dom";
import Layout from "../components/Layout";

const Home = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
        <h1 className="text-6xl font-bold mb-4">ArdelyoPlus</h1>
        <p className="text-2xl mb-8">Where Innovation Meets Empowerment</p>
        <Link
          to="/products"
          className="bg-white text-black px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-200 transition-colors"
        >
          Explore Our Universe
        </Link>
      </div>
    </Layout>
  );
};

export default Home;
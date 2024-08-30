import Layout from "../components/Layout";
import { Link } from "react-router-dom";

const ProductCategory = ({ title, description, link }) => (
  <div className="mb-8">
    <h2 className="text-2xl font-bold mb-2">{title}</h2>
    <p className="mb-2">{description}</p>
    <Link to={link} className="text-blue-400 hover:underline">Learn more</Link>
  </div>
);

const Products = () => {
  return (
    <Layout>
      <div className="container mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-8">Our Products</h1>
        
        <ProductCategory
          title="Apps"
          description="LYO AI: Your AI-Powered School Companion."
          link="https://preview--lyo-ai-designs-04.gptengineer.run/"
        />
        
        <ProductCategory
          title="Technology (Coming Soon)"
          description="Explore cutting-edge tech solutions designed to enhance everyday life."
          link="#"
        />
        
        <ProductCategory
          title="Apparel (Coming Soon)"
          description="Express yourself with our unique and stylish clothing line."
          link="#"
        />
        
        <ProductCategory
          title="Accessories (Coming Soon)"
          description="Complete your look with our collection of innovative accessories."
          link="#"
        />
      </div>
    </Layout>
  );
};

export default Products;
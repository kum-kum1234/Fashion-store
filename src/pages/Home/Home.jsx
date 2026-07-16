import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import ProductCard from "../../components/ProductCard/ProductCard";
import Footer from "../../components/Footer/Footer";
import Stats from "../../components/Stats/Stats";
import CategorySection from "../../components/Categories/CategorySection";
import Trending from "../../components/Trending/Trending";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";
import  {products}  from "../../data/products";

import "./Home.css";

function Home() {

  const featuredProducts = products.slice(0,4);

  return (
    <>

      <Navbar />

      <Hero />

      <section className="section">

        <div className="container">

          <h2 className="section-title">
            Featured Collection
          </h2>

          <div className="products-grid">

            {
              featuredProducts.map(product=>(
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))
            }

          </div>

        </div>

      </section>
      <Stats />

      <CategorySection />

      <Trending />

      <WhyChooseUs />


      <Footer />


    </>
  );
}

export default Home;
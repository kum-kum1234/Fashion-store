import { useEffect, useMemo, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import SearchBar from "../../components/SearchBar/SearchBar";
import CategoryFilter from "../../components/CategoryFilter/CategoryFilter";
import SortDropdown from "../../components/SortDropdown/SortDropdown";
import ProductCard from "../../components/ProductCard/ProductCard";
import SkeletonCard from "../../components/SkeletonCard/SkeletonCard";

import { products } from "../../data/products";
import "./Products.css";

function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOption, setSortOption] = useState("default");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchCategory =
        category === "All" || product.category === category;

      const matchSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });

    switch (sortOption) {
      case "lowToHigh":
        result.sort((a, b) => a.price - b.price);
        break;

      case "highToLow":
        result.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;

      default:
        break;
    }

    return result;
  }, [search, category, sortOption]);

  return (
    <>
      <Navbar />

      <section className="products-page section">
        <div className="container">

          <h1 className="section-title">
            Our Collection
          </h1>

          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <CategoryFilter
            category={category}
            setCategory={setCategory}
          />

          <SortDropdown
            sortOption={sortOption}
            setSortOption={setSortOption}
          />

          <div className="products-grid">

            {loading ? (

              Array.from({ length: 8 }).map((_, index) => (
                <SkeletonCard key={index} />
              ))

            ) : filteredProducts.length > 0 ? (

              filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))

            ) : (

              <div className="no-product">
                <h2>No Products Found 😕</h2>
                <p>
                  Try searching for another product or selecting a different category.
                </p>
              </div>

            )}

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}
export default Products;
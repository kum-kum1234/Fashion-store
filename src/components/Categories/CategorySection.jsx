import { Link } from "react-router-dom";
import "./CategorySection.css";

const categories = [

  {
    title: "Men",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700",
  },

  {
    title: "Women",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=700",
  },

  {
    title: "Shoes",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
  },

  {
    title: "Accessories",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700",
  },

];

function CategorySection() {

  return (

    <section className="categories">

      <div className="container">

        <h2>

          Shop By Category

        </h2>

        <p>

          Discover premium fashion for every occasion.

        </p>

        <div className="category-grid">

          {categories.map((item) => (

            <Link
              key={item.title}
              to="/products"
              className="category-card"
            >

              <img
                src={item.image}
                alt={item.title}
              />

              <div className="overlay">

                <h3>

                  {item.title}

                </h3>

                <span>

                  Shop Now →

                </span>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </section>

  );

}

export default CategorySection;
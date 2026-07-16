import ProductCard from "../ProductCard/ProductCard";
import { products } from "../../data/products";
import "./Trending.css";

function Trending() {

    const trendingProducts = products.slice(0,8);

    return(

        <section className="trending">

            <div className="container">

                <h2>

                    🔥 Trending This Week

                </h2>

                <p>

                    Best selling products loved by thousands of customers.

                </p>

                <div className="trending-grid">

                    {trendingProducts.map((product,index)=>(

                        <div
                            key={product.id}
                            className="trending-card"
                        >

                            <span
                                className={
                                    index%3===0
                                    ? "badge new"
                                    : index%3===1
                                    ? "badge sale"
                                    : "badge hot"
                                }
                            >

                                {
                                    index%3===0
                                    ? "NEW"
                                    : index%3===1
                                    ? "SALE"
                                    : "HOT"
                                }

                            </span>

                            <ProductCard
                                product={product}
                            />

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );

}

export default Trending;
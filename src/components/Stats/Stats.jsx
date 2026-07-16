import {
  FaBoxOpen,
  FaUsers,
  FaTruck,
  FaStar
} from "react-icons/fa";

import "./Stats.css";

function Stats() {
  const stats = [
    {
      icon: <FaBoxOpen />,
      number: "20K+",
      title: "Products"
    },
    {
      icon: <FaUsers />,
      number: "50K+",
      title: "Happy Customers"
    },
    {
      icon: <FaTruck />,
      number: "Free",
      title: "Shipping"
    },
    {
      icon: <FaStar />,
      number: "4.9★",
      title: "Customer Rating"
    }
  ];

  return (
    <section className="stats">

      <div className="container">

        <div className="stats-grid">

          {stats.map((item, index) => (

            <div
              key={index}
              className="stat-card"
            >

              <div className="stat-icon">

                {item.icon}

              </div>

              <h2>

                {item.number}

              </h2>

              <p>

                {item.title}

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Stats;
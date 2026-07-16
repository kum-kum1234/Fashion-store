import {
    FaShippingFast,
    FaLock,
    FaUndoAlt,
    FaAward
} from "react-icons/fa";

import "./WhyChooseUs.css";

const features = [

    {
        icon:<FaShippingFast />,
        title:"Free Delivery",
        description:"Fast & reliable shipping on every order."
    },

    {
        icon:<FaLock />,
        title:"Secure Payment",
        description:"100% secure payment with trusted gateways."
    },

    {
        icon:<FaUndoAlt />,
        title:"Easy Returns",
        description:"Simple 7-day return & exchange policy."
    },

    {
        icon:<FaAward />,
        title:"Premium Quality",
        description:"Handpicked premium products for everyone."
    }

];

function WhyChooseUs(){

    return(

        <section className="why-section">

            <div className="container">

                <h2>

                    Why Choose FashionHub

                </h2>

                <p>

                    Experience premium shopping with trusted quality,
                    secure payments and lightning-fast delivery.

                </p>

                <div className="why-grid">

                    {

                        features.map((item,index)=>(

                            <div
                                className="why-card"
                                key={index}
                            >

                                <div className="why-icon">

                                    {item.icon}

                                </div>

                                <h3>

                                    {item.title}

                                </h3>

                                <p>

                                    {item.description}

                                </p>

                            </div>

                        ))

                    }

                </div>

            </div>

        </section>

    );

}

export default WhyChooseUs;
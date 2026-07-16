import { useState } from "react";
import "./ProductGallery.css";

function ProductGallery({ images, name }) {
 const [selectedImage,setSelectedImage]=
useState(images[0]);
  return (
    <div className="gallery">

      <div className="main-image">

        <img
          src={selectedImage}
          alt={name}
        />

      </div>

      <div className="thumbnail-container">

        {images.map((image, index) => (

          <img
            key={index}
            src={image}
            alt={name}
            className={
              selectedImage === image
                ? "thumbnail active"
                : "thumbnail"
            }
            onClick={() => setSelectedImage(image)}
          />

        ))}

      </div>

    </div>
  );
}

export default ProductGallery;
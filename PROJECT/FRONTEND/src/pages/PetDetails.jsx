import React from "react";
import { useParams } from "react-router-dom";

import image1 from "../assets/images/product/image-1.png";
import image2 from "../assets/images/product/image-2.png";
import image3 from "../assets/images/product/image-3.png";
import image4 from "../assets/images/product/image-4.png";

const PetDetails = () => {
  const { id } = useParams();

  const pets = [
    {
      id: 1,
      name: "Golden Retriever",
      img: image1,
      desc: "Friendly, loyal and great for families.",
      longDesc:
        "The Golden Retriever is one of the most friendly and intelligent dog breeds. Perfect for families with kids.",
    },
    {
      id: 2,
      name: "Persian Cat",
      img: image2,
      desc: "Calm, gentle and luxurious coat.",
      longDesc:
        "Persian cats are affectionate, calm, and known for their long, silky fur. They are perfect indoor pets.",
    },
    {
      id: 3,
      name: "German Shepherd",
      img: image3,
      desc: "Smart, strong and highly trainable.",
      longDesc:
        "German Shepherds are highly intelligent and are often used in police and military roles.",
    },
    {
      id: 4,
      name: "Siamese Cat",
      img: image4,
      desc: "Vocal, affectionate and playful.",
      longDesc:
        "Siamese cats are known for their loud vocal behavior and deep emotional bond with owners.",
    },
  ];

  const pet = pets.find((p) => p.id === Number(id));

  if (!pet) {
    return <h2 className="text-center mt-5">Pet Not Found</h2>;
  }

  return (
    <div className="container my-5">
      <div className="row d-flex align-items-center">
        <div className="col-md-6">
          <img
            src={pet.img}
            alt={pet.name}
            className="img-fluid rounded"
            style={{ height: "350px", objectFit: "cover" }}
          />
        </div>

        <div className="col-md-6">
          <h2>{pet.name}</h2>
          <p className="text-muted">{pet.desc}</p>
          <p>{pet.longDesc}</p>

          <button
            className="btn btn-secondary mt-3"
            onClick={() => window.history.back()}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default PetDetails;

import React from "react";
import { Carousel } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

// Carousel Images
import slider1 from "../../assets/images/product/image-1.png";
import slider2 from "../../assets/images/product/image-2.png";
import slider3 from "../../assets/images/product/image-4.png";

// Popular Pets Images
import image1 from "../../assets/images/product/image-1.png";
import image2 from "../../assets/images/product/image-2.png";
import image3 from "../../assets/images/product/image-3.png";
import image4 from "../../assets/images/product/image-4.png";

const HomeSection = () => {
  const navigate = useNavigate();

  const popularPets = [
    {
      id: 1,
      name: "Golden Retriever",
      img: image1,
      desc: "Friendly, loyal and great for families.",
    },
    {
      id: 2,
      name: "Persian Cat",
      img: image2,
      desc: "Calm, gentle and luxurious coat.",
    },
    {
      id: 3,
      name: "German Shepherd",
      img: image3,
      desc: "Smart, strong and highly trainable.",
    },
    {
      id: 4,
      name: "Siamese Cat",
      img: image4,
      desc: "Vocal, affectionate and playful.",
    },
  ];

  return (
    <>
      {/* ------------------------- */}
      {/*        CAROUSEL           */}
      {/* ------------------------- */}
      <Carousel fade interval={2500}>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src={slider1}
            alt="Slide 1"
            style={{ height: "450px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h3>Best Products</h3>
            <p>High quality items for the best price.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src={slider2}
            alt="Slide 2"
            style={{ height: "450px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h3>New Arrivals</h3>
            <p>Check out our latest collections.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src={slider3}
            alt="Slide 3"
            style={{ height: "450px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h3>Special Discount</h3>
            <p>Don’t miss our amazing offers.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      {/* ------------------------- */}
      {/*      POPULAR PETS         */}
      {/* ------------------------- */}
      <div className="container my-5">
        <h2 className="text-center mb-4">Popular Pets</h2>

        <div className="row">
          {popularPets.map((pet) => (
            <div className="col-md-3 col-sm-6 mb-4" key={pet.id}>
              <div className="card shadow-sm rounded-4">
                <img
                  src={pet.img}
                  alt={pet.name}
                  className="card-img-top"
                  style={{ height: "220px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h5>{pet.name}</h5>
                  <p className="text-muted">{pet.desc}</p>

                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => navigate(`/pet/${pet.id}`)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default HomeSection;

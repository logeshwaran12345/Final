import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import img1 from "../../assets/images/product/image-1.png"; // Put correct extension

const MainPage = () => {
  return (
    <div className="py-5 bg-light">
      <Container>
        <Row className="align-items-center">

          <Col md={6} className="mb-4 mb-md-0">
            <img
              src={img1}  
              alt="Logu Pet Shop"
              className="img-fluid rounded shadow"
            />
          </Col>

          <Col md={6}>
            <h2 className="fw-bold mb-3">About Logu Pet Shop</h2>

            <p className="text-secondary">
              At <strong>Logu Pet Shop</strong>, we believe every pet deserves love,
              comfort and the best care possible. What started as a small passion for
              animals has now grown into a trusted destination for pet owners.
            </p>

            <p className="text-secondary">
              We offer premium pet products, healthy foods, accessories, toys,
              grooming essentials, and everything your furry companions need to live
              a happy and active life.
            </p>

            <p className="text-secondary">
              Our team is committed to bringing you the best pet care guidance,
              friendly service, and high-quality products at affordable prices.
              Whether you're a new pet parent or an experienced one —
              <strong> Logu Pet Shop is always here for you and your pets.</strong>
            </p>
          </Col>

        </Row>
      </Container>
    </div>
  );
};

export default MainPage;

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import heroImg from "../../assets/about-banner.jpg"; // CHANGE this image

const FirstTab = () => {
  return (
    <div className="py-5 bg-light">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <img src={heroImg} alt="About" className="img-fluid rounded shadow" />
          </Col>
          <Col md={6}>
            <h1 className="fw-bold mb-3">About Our Company</h1>
            <p className="text-secondary">
              We strive to deliver the best products and services with a strong focus
              on customer satisfaction and continuous improvement.
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default FirstTab;

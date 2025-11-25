import React from "react";
import { Container, Tab, Tabs } from "react-bootstrap";

const AboutTabPage = () => {
  return (
    <Container className="py-5">
      <Tabs defaultActiveKey="vision" id="about-tabs" className="mb-3">

        <Tab eventKey="vision" title="Vision">
          <p className="text-secondary">
            Our vision is to grow globally by providing unmatched service and value.
          </p>
        </Tab>

        <Tab eventKey="mission" title="Mission">
          <p className="text-secondary">
            Our mission is to deliver innovative products with top quality.
          </p>
        </Tab>

        <Tab eventKey="values" title="Values">
          <p className="text-secondary">
            Integrity, quality, and customer satisfaction are our core values.
          </p>
        </Tab>

      </Tabs>
    </Container>
  );
};

export default AboutTabPage;

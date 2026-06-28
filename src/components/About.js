import React from 'react';
import { Container, Card, Row, Col } from 'react-bootstrap';

const About = () => {
  return (
    <Container className="py-4">
      <Card className="border-0 shadow-sm p-4 bg-light">
        <Card.Body>
          <Card.Title className="text-danger fs-2 fw-bold mb-3">About Our Quiz App</Card.Title>
          <Card.Text className="fs-5 text-secondary">
            Welcome to the ultimate Online Quiz Application! This platform is designed to test 
            your knowledge across various topics while providing a seamless and interactive user experience.
          </Card.Text>
          <hr className="my-4" />
          <Row className="g-4">
            <Col md={6}>
              <h5>🚀 Features</h5>
              <ul>
                <li>Interactive routing powered by React Router.</li>
                <li>Responsive UI components built with React Bootstrap.</li>
                <li>Real-time score calculation and instant feedback.</li>
              </ul>
            </Col>
            <Col md={6}>
              <h5>🛠️ Technology Stack</h5>
              <ul>
                <li>ReactJS (Functional Components & Hooks)</li>
                <li>React Router DOM (v6)</li>
                <li>React Bootstrap & Bootstrap CSS</li>
              </ul>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default About;
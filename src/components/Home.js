import React from 'react';
import { Carousel, Row, Col, Image } from 'react-bootstrap';

// Import images so Webpack can process them.
import banner1 from '../images/slide1.jpg';
import banner2 from '../images/slide2.jpg';
import banner3 from '../images/slide3.jpg';

import event1 from '../images/event-1.jpg';
import event2 from '../images/event-2.jpg';
import event3 from '../images/event-3.jpg';
import event5 from '../images/event-5.jpg';
import event6 from '../images/event-6.jpg';
import event7 from '../images/event-7.jpg';

const Home = () => {
  const circleImages = [
    event1, event2, event3,
    event5, event6, event7
  ];

  return (
    <div>
      <Carousel className="mb-4">
        <Carousel.Item>
          <img className="d-block w-100" src={banner1} alt="First slide" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src={banner2} alt="Second slide" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src={banner3} alt="Third slide" />
        </Carousel.Item>
      </Carousel>

      <Row className="justify-content-center text-center mb-4">
        {circleImages.map((img, index) => (
          <Col xs={4} md={2} key={index} className="mb-3">
            <Image src={img} roundedCircle thumbnail style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
          </Col>
        ))}
      </Row>

      <h1 className="text-danger mt-4">This is Home Page</h1>
    </div>
  );
};

export default Home;
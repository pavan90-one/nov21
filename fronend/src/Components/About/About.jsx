import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

function About() {
  return (
    <Container className="py-5">
      {/* Hero Section */}
      <div className="p-5 mb-4 bg-light rounded-3 text-center">
        <Container fluid className="py-5">
          <h1 className="display-5 fw-bold">Welcome to PR Market</h1>
          <p className="col-md-8 fs-4 mx-auto">
            Your one-stop destination for fresh produce, daily essentials, and quality products. 
            We are committed to bringing the best to your table.
          </p>
          <Button variant="primary" size="lg">Shop Now</Button>
        </Container>
      </div>

      {/* Our Story Section */}
      <Row className="align-items-center mb-5">
        <Col md={6}>
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Supermarket Aisle" 
            className="img-fluid rounded shadow"
          />
        </Col>
        <Col md={6}>
          <h2 className="fw-bold mb-3">Our Story</h2>
          <p className="lead">
            Founded with a vision to revolutionize the grocery shopping experience, PR Market has grown from a small local store to a trusted community partner.
          </p>
          <p>
            We believe in quality, affordability, and sustainability. Our team works tirelessly to source the freshest ingredients directly from farmers and trusted suppliers, ensuring that you get nothing but the best.
          </p>
        </Col>
      </Row>

      {/* Why Choose Us Section */}
      <div className="mb-5">
        <h2 className="text-center fw-bold mb-4">Why Choose PR Market?</h2>
        <Row xs={1} md={2} lg={4} className="g-4">
          <Col>
            <Card className="h-100 border-0 shadow-sm text-center">
              <Card.Body>
                <div className="display-4 text-primary mb-3">
                  <i className="bi bi-basket"></i>
                </div>
                <Card.Title>Fresh Produce</Card.Title>
                <Card.Text>
                  Farm-fresh vegetables and fruits delivered daily to our shelves.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="h-100 border-0 shadow-sm text-center">
              <Card.Body>
                <div className="display-4 text-success mb-3">
                  <i className="bi bi-tag"></i>
                </div>
                <Card.Title>Best Prices</Card.Title>
                <Card.Text>
                  Competitive pricing on all your daily needs without compromising quality.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="h-100 border-0 shadow-sm text-center">
              <Card.Body>
                <div className="display-4 text-warning mb-3">
                  <i className="bi bi-clock"></i>
                </div>
                <Card.Title>24/7 Support</Card.Title>
                <Card.Text>
                  Our customer service team is always here to help you with your queries.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="h-100 border-0 shadow-sm text-center">
              <Card.Body>
                <div className="display-4 text-info mb-3">
                  <i className="bi bi-truck"></i>
                </div>
                <Card.Title>Fast Delivery</Card.Title>
                <Card.Text>
                  Get your groceries delivered to your doorstep in record time.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>

      {/* Call to Action */}
      <div className="text-center py-5">
        <h3>Ready to experience the best?</h3>
        <p className="text-muted">Visit our store or order online today!</p>
        <Button variant="outline-dark" size="lg">Contact Us</Button>
      </div>
    </Container>
  );
}

export default About;
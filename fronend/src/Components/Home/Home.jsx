import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-light text-center py-5 mb-5" style={{ backgroundColor: "#e8f5e9" }}>
        <Container>
          <h1 className="display-3 fw-bold text-success mb-3">Fresh from the Farm to Your Table</h1>
          <p className="lead mb-4 text-secondary">
            Experience the difference of direct sourcing. We bridge the gap between farmers and you.
          </p>
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
            alt="Fresh Supermarket Produce" 
            className="img-fluid rounded shadow mb-4"
            style={{ maxHeight: "400px", width: "100%", objectFit: "cover" }}
          />
          <div>
            <Button variant="success" size="lg" className="px-5">
                Shop Fresh
            </Button>
          </div>
        </Container>
      </div>

      <Container>
        {/* Business Model Section */}
        <div className="mb-5 text-center">
          <h2 className="fw-bold mb-4">Our Unique Model</h2>
          <p className="text-muted mb-5 mx-auto" style={{ maxWidth: "700px" }}>
            At PR Supermarket, we believe in fairness. We buy directly from farmers, ensuring they get the best margin, and sell directly to you, ensuring you get the best price.
          </p>
          
          <Row className="justify-content-center align-items-center g-4">
            <Col md={3}>
              <div className="p-4 border rounded shadow-sm bg-white">
                <div className="display-4 text-success mb-2"><i className="bi bi-flower1"></i></div>
                <h4 className="fw-bold">Farmers</h4>
                <p className="small text-muted">Sell at good margins</p>
              </div>
            </Col>
            <Col md={1} className="d-none d-md-block">
              <div className="display-6 text-muted"><i className="bi bi-arrow-right"></i></div>
            </Col>
            <Col md={3}>
              <div className="p-4 border rounded shadow-sm bg-success text-white">
                <div className="display-4 mb-2"><i className="bi bi-shop"></i></div>
                <h4 className="fw-bold">PR Store</h4>
                <p className="small">The trusted bridge</p>
              </div>
            </Col>
            <Col md={1} className="d-none d-md-block">
              <div className="display-6 text-muted"><i className="bi bi-arrow-right"></i></div>
            </Col>
            <Col md={3}>
              <div className="p-4 border rounded shadow-sm bg-white">
                <div className="display-4 text-primary mb-2"><i className="bi bi-people"></i></div>
                <h4 className="fw-bold">Customers</h4>
                <p className="small text-muted">Buy at less prices</p>
              </div>
            </Col>
          </Row>
        </div>

        {/* Benefits Section */}
        <div className="py-5">
          <h2 className="text-center fw-bold mb-5">Why Everyone Wins</h2>
          <Row xs={1} md={2} className="g-4">
            <Col>
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="d-flex align-items-start">
                  <div className="display-5 text-success me-3"><i className="bi bi-cash-coin"></i></div>
                  <div>
                    <Card.Title className="fw-bold">For Our Farmers</Card.Title>
                    <Card.Text>
                      By eliminating unnecessary middlemen, we ensure that the hard-working farmers receive a fair and profitable share for their produce.
                    </Card.Text>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="d-flex align-items-start">
                  <div className="display-5 text-primary me-3"><i className="bi bi-cart-check"></i></div>
                  <div>
                    <Card.Title className="fw-bold">For Our Customers</Card.Title>
                    <Card.Text>
                      You get the freshest quality products at prices lower than the market average, directly benefiting from our efficient supply chain.
                    </Card.Text>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  );
}

export default Home;
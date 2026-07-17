import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";


function CustomNavbar(){
  return (
    <Navbar expand="lg" className="custom-navbar" sticky="top">
      <Container>

        <Navbar.Brand href="#home" className="brand">
          🚌 Ahuja Travels
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">

          <Nav className="ms-auto">

            <Nav.Link href="#home">Home</Nav.Link>

            <Nav.Link href="#book">
              Book Seat
            </Nav.Link>

            <Nav.Link href="#booking">
              My Booking
            </Nav.Link>

            <Nav.Link href="#contact">
              Contact
            </Nav.Link>

            <Button
              variant="warning"
              className="ms-3"
            >
              Book Now
            </Button>

          </Nav>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

export default CustomNavbar;

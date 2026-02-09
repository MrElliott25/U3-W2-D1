import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";

function MyNav() {
  return (
    <Navbar sticky="top" className="bg-warning">
      <Navbar.Brand className="text-primary ms-3">Epi-Book</Navbar.Brand>
      <Nav className="text-danger ms-auto me-5">
        <Nav.Link href="#">Home</Nav.Link>
        <Nav.Link href="#">About</Nav.Link>
        <Nav.Link href="#">Browse</Nav.Link>
      </Nav>
    </Navbar>
  );
}

export default MyNav;

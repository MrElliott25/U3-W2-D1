import "bootstrap/dist/css/bootstrap.min.css";
import { Navbar, Container } from "react-bootstrap";

function MyFooter() {
  return (
    <Navbar fixed="bottom" className="bg-primary border-top shadow-sm py-2">
      <Container className="justify-content-center">
        <span className="text-warning small">
          © 2026 Epi-Book - Il catalogo di libri più fornito del mondo!
        </span>
      </Container>
    </Navbar>
  );
}
export default MyFooter;

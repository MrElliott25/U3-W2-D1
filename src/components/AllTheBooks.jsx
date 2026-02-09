import "bootstrap/dist/css/bootstrap.min.css";

import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import libri from "../assets/data/books/horror.json";
import { Container, Row, Col } from "react-bootstrap";

function AllTheBooks() {
  return (
    <Container className="m-0 mw-100">
      <Row className="g-3 gap-3 justify-content-center">
        {libri.map((libro) => {
          return (
            <Card className="p-0" style={{ width: "15%" }}>
              <Card.Img
                className="object-fit-cover w-100"
                src={libro.img}
                style={{ height: "18rem" }}
              />
              <Card.Body>
                <Card.Title>{libro.title}</Card.Title>
                <Card.Text>€{libro.price}</Card.Text>
                <Button variant="primary">Acquista</Button>
              </Card.Body>
            </Card>
          );
        })}
      </Row>
    </Container>
  );
}

export default AllTheBooks;

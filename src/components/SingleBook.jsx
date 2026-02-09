import "bootstrap/dist/css/bootstrap.min.css";

import { Component } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

class SingleBook extends Component {
  render() {
    const { img, title, price, asin, myBorder, setBookId } = this.props;

    return (
      <Card
        className="p-0"
        style={{ width: "45%", border: myBorder }}
        key={asin}
        onClick={() => setBookId(asin)}
      >
        <Card.Img className="object-fit-cover w-100" src={img} style={{ height: "30rem" }} />
        <Card.Body>
          <Card.Title>{title}</Card.Title>
          <Card.Text>€{price}</Card.Text>
          <Button variant="primary">Acquista</Button>
        </Card.Body>
      </Card>
    );
  }
}
export default SingleBook;

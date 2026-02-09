import "bootstrap/dist/css/bootstrap.min.css";

import { Container, Row, Col, Alert } from "react-bootstrap";
import SingleBook from "./SingleBook";
import CommentArea from "./CommentArea";
import { Component } from "react";

class BookList extends Component {
  state = {
    bookId: "",
    loading: false,
  };

  setBookId = (returnedBookId) => {
    this.setState({ bookId: returnedBookId, loading: true });
    console.log(this.state.bookId);
  };

  render() {
    return (
      <Container className="m-0 mw-100">
        <Row className="justify-content-center">
          <Col xs={6} className="p-0">
            <Row className=" justify-content-center gap-3">
              {this.props.libri.map((libro) => {
                return (
                  <SingleBook
                    price={libro.price}
                    title={libro.title}
                    img={libro.img}
                    key={libro.asin}
                    asin={libro.asin}
                    myBorder={
                      this.state.bookId === libro.asin ? "3px solid red" : "3px solid transparent"
                    }
                    setBookId={this.setBookId}
                  />
                );
              })}
            </Row>
          </Col>
          <Col xs={6} className="p-0">
            {this.state.loading && true ? (
              <CommentArea bookId={this.state.bookId} />
            ) : (
              <Alert className="fs-1 text-center mx-2 fw-bold" variant="primary">
                No books selected yet.
              </Alert>
            )}
          </Col>
        </Row>
      </Container>
    );
  }
}

export default BookList;

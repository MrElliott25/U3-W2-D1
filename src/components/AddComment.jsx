import "bootstrap/dist/css/bootstrap.min.css";
import { Component } from "react";
import { Form } from "react-bootstrap";
import { Button } from "react-bootstrap";

class AddComment extends Component {
  initialComment = {
    comment: "",
    rate: 1,
    elementId: this.props.bookId,
  };
  addingComment = () => {
    fetch(this.props.commentsUrl, {
      method: "POST",
      body: JSON.stringify(this.state.userComment),
      headers: {
        Authorization: this.props.token,
        "Content-Type": "application/json",
      },
    })
      .then((response) => {
        if (response.ok) this.setState({ userComment: this.initialComment });
        else throw new Error("Errore nella POST");
      })
      .catch((err) => {
        console.log("Errore: " + err);
      });
  };

  state = {
    userComment: this.initialComment,
  };

  render() {
    return (
      <Form className="p-3 border rounded shadow-sm">
        <Form.Group className="mb-3" controlId="rate">
          <Form.Label>Rate this Book! (1-5)</Form.Label>
          <Form.Control
            type="number"
            min="1"
            max="5"
            value={this.state.userComment.rate}
            onChange={(e) =>
              this.setState({ userComment: { ...this.state.userComment, rate: e.target.value } })
            }
            required
          />
          <Form.Control
            className="my-2"
            type="text"
            value={this.state.userComment.comment}
            placeholder="Lasciaci un commento!"
            onChange={(e) =>
              this.setState({ userComment: { ...this.state.userComment, comment: e.target.value } })
            }
            required
          />
          <Button
            variant="primary"
            type="submit"
            onClick={(e) => {
              e.preventDefault();
              this.addingComment();
            }}
            className="w-100"
          >
            Invia!
          </Button>
        </Form.Group>
      </Form>
    );
  }
}

export default AddComment;

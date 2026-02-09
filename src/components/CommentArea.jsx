import "bootstrap/dist/css/bootstrap.min.css";

import { Component } from "react";
import CommentList from "./CommentList";
import AddComment from "./AddComment";
import { Container } from "react-bootstrap";

const commentsURL = "https://striveschool-api.herokuapp.com/api/comments/";
const token =
  "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTczM2Y4Njg1ZTNiMTAwMTViNWVkOTkiLCJpYXQiOjE3NzAzMDAwMDMsImV4cCI6MTc3MTUwOTYwM30.eFXQB728P2SzvL0ZDSSu8E9gbd4POyn0hJnwza6dqvg";
class CommentArea extends Component {
  state = {
    comments: [],
  };

  getComments = () => {
    fetch(commentsURL + this.props.bookId, {
      headers: {
        Authorization: token,
      },
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        }
      })
      .then((commentsFromAPI) => {
        this.setState({ comments: commentsFromAPI });
      })
      .catch((err) => {
        throw new Error("Errore: " + err);
      });
  };

  componentDidMount() {
    this.getComments();
  }

  componentDidUpdate(prevProps) {
    prevProps.bookId !== this.props.bookId ? this.getComments() : null;
  }

  render() {
    return (
      <Container>
        <AddComment commentsUrl={commentsURL} token={token} bookId={this.props.bookId} />
        <CommentList commentsArray={this.state.comments} />
      </Container>
    );
  }
}

export default CommentArea;

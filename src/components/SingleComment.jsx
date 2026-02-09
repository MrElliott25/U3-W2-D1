import "bootstrap/dist/css/bootstrap.min.css";
import { Component } from "react";

class SingleComment extends Component {
  render() {
    return (
      <li className="list-group-item d-flex justify-content-between align-items-start">
        <div className="ms-2 me-auto">{this.props.comment}</div>
        <span className="badge bg-warning text-dark rounded-pill">{this.props.rate} ★</span>
      </li>
    );
  }
}

export default SingleComment;

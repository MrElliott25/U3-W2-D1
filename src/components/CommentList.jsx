import "bootstrap/dist/css/bootstrap.min.css";

import SingleComment from "./SingleComment";
import { Component } from "react";

class CommentList extends Component {
  render() {
    return (
      <ul className="list-group shadow-sm mt-3">
        {this.props.commentsArray.map((singleComment) => {
          return (
            <SingleComment
              key={singleComment._id}
              comment={singleComment.comment}
              rate={singleComment.rate}
            />
          );
        })}
      </ul>
    );
  }
}

export default CommentList;

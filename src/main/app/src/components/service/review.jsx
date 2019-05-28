import React, { Component, Fragment } from "react";
import Rating from "react-star-review";
import List from "../view/list/List";

class Review extends Component {
  render() {
    const items = this.props.items.map((item, index) => (
      <div key={index} className="col-lg-4 col-sm-6 portfolio-item review-item">
        <div className="col col-sm-12 review-user">
          {/* <i className="fa fa-user user-icon"/> */}
          <span className="user-letter">{item.userName.substring(0, 2)}</span>
          <div className="review-block-name">
            <a href="#">{item.userName}</a>
            <div className="review-block-date">{item.rdate}</div>
          </div>
        </div>
        <div className="col col-sm-12">
          <div className="review-block-rate">
            <Rating rating={item.orating}
              size={20} />
          </div>
          {/* <div className="review-block-title">Electricals</div> */}
          <div className="review-block-description"> {item.comment}
          </div>
        </div>
      </div>
    ));
    return (
      <div className="review-component">
        <h4 className="pane-title">Reviews</h4>
        <div className="row review-row">
          <List items={items} />
        </div>
      </div>
    );
  }
}
export default Review;

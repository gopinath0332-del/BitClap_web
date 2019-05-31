import React, { Component } from "react";
import Rating from "react-star-review";
import { connect } from "react-redux";
import List from "../view/list/List";

@connect((store) => {
  return {
    reviews: store.app.reviews
  };
})
class Review extends Component {
  render() {
    const items = this.props.reviews.map((item, index) => (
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
      <div className="review-home row">
        <h2>Customer Review</h2>
        <div className="row review-row">
          <List items={items} />
        </div>
      </div>
    );
  }
}

export default Review;

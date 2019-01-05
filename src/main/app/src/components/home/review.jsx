import React, { Component, Fragment } from "react";

class Review extends Component {
  render() {
    return (
      <Fragment>
        <h2>Customer Review</h2>
        <div className="row review-row">
          <div className="col-lg-4 col-sm-6 portfolio-item">
            <div className="col-sm-12 review-user">
              <img src="./images/100x100.png" className="img-rounded" />
              <div className="review-block-name">
                <a href="#">nktailor</a>
                <div className="review-block-date">January 29, 2019<br />1 day ago</div>
              </div>
            </div>
          </div>
          <div className="col-sm-12">
            <div className="review-block-rate">
              <button type="button" className="btn btn-warning btn-xs" aria-label="Left Align">
                <span className="glyphicon glyphicon-star" aria-hidden="true"/>
              </button>
              <button type="button" className="btn btn-warning btn-xs" aria-label="Left Align">
                <span className="glyphicon glyphicon-star" aria-hidden="true"/>
              </button>
              <button type="button" className="btn btn-warning btn-xs" aria-label="Left Align">
                <span className="glyphicon glyphicon-star" aria-hidden="true"/>
              </button>
              <button type="button" className="btn btn-default btn-grey btn-xs" aria-label="Left Align">
                <span className="glyphicon glyphicon-star" aria-hidden="true"/>
              </button>
              <button type="button" className="btn btn-default btn-grey btn-xs" aria-label="Left Align">
                <span className="glyphicon glyphicon-star" aria-hidden="true"/>
              </button>
            </div>
            <div className="review-block-title">Electricals</div>
            <div className="review-block-description">this was nice in buy. this was nice in buy. this was nice in buy. this was
              nice in buy this was nice in buy this was nice in buy this was nice in buy this was nice in buy
        </div>
          </div>
        </div>
      </Fragment>
    );
  }
}

export default Review;

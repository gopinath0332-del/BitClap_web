import React, { Component, Fragment } from "react";

class Review extends Component {
  render() {
    return (
      <Fragment>
        <h2>Customer Review</h2>
        <div className="row review-row">
          <div className="col-lg-4 col-sm-6 portfolio-item">
            <div className="col-sm-12 review-user">
              <img src="./images/100x100.png" class="img-rounded" />
              <div class="review-block-name">
                <a href="#">nktailor</a>
                <div class="review-block-date">January 29, 2019<br />1 day ago</div>
              </div>Ò
            </div>
          </div>
          <div class="col-sm-12">
            <div class="review-block-rate">
              <button type="button" class="btn btn-warning btn-xs" aria-label="Left Align">
                <span class="glyphicon glyphicon-star" aria-hidden="true"></span>
              </button>
              <button type="button" class="btn btn-warning btn-xs" aria-label="Left Align">
                <span class="glyphicon glyphicon-star" aria-hidden="true"></span>
              </button>
              <button type="button" class="btn btn-warning btn-xs" aria-label="Left Align">
                <span class="glyphicon glyphicon-star" aria-hidden="true"></span>
              </button>
              <button type="button" class="btn btn-default btn-grey btn-xs" aria-label="Left Align">
                <span class="glyphicon glyphicon-star" aria-hidden="true"></span>
              </button>
              <button type="button" class="btn btn-default btn-grey btn-xs" aria-label="Left Align">
                <span class="glyphicon glyphicon-star" aria-hidden="true"></span>
              </button>
            </div>
            <div class="review-block-title">Electricals</div>
            <div class="review-block-description">this was nice in buy. this was nice in buy. this was nice in buy. this was
              nice in buy this was nice in buy this was nice in buy this was nice in buy this was nice in buy
        </div>
          </div>
        </div>
      </Fragment>
    );
  }
}

export default Review;

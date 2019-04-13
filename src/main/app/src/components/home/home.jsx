import React, { Component, Fragment } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";

import Header from "./header";
import Portfolios from "./portfolios";
import Review from "./review";

import "./home.scss";
import * as actions from "../../app/actions";

@connect((store) => {
  return {
    services: store.services,
    reviews: store.app.reviews
  };
})
@autobind
class Home extends Component {
  constructor(args) {
    super(args);
  }

  UNSAFE_componentWillMount() {
    this.props.dispatch(actions.fetchServices());
  }

  render() {
    return (
      <Fragment>
        <Header services={this.props.services} />
        <div className="container">
          <h1 className="my-4">Welcome to Bitclap</h1>
          <Portfolios services={this.props.services} />
          {
            this.props.reviews.length > 0 && <Review />
          }

        </div>
      </Fragment>
    );
  }
}

export default withRouter(Home);

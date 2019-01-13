import React, {Component, Fragment} from "react";
import {withRouter} from "react-router-dom";
import {autobind} from 'core-decorators';
import { connect } from "react-redux";

import Header from "./header";
import Portfolios from "./portfolios";
import Review from "./review";

import "./home.scss";
import services from "./data";

@connect((store) => {
  return {
    services: store.services
  };
})
@autobind
class Home extends Component {
  constructor(args){
    super(args);
    console.log(this.props);
  }
  render() {
    return (
      <Fragment>
        <Header services={services}/>
        <div className="container">
          <h1 className="my-4">Welcome to Bitclap</h1>
          <Portfolios services={services}/>
          <Review/>
        </div>
      </Fragment>
    );
  }
}

export default withRouter(Home);

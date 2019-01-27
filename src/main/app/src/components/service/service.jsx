import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import queryString from 'query-string';
import { connect } from "react-redux";
import { autobind } from 'core-decorators';

import "./service.scss";

import * as actions from "../../app/actions";

/**
 * Service class
 *
 * @class Service
 * @extends {Component}
 */
@connect((store) => {
  return {
    service: { ...store.currentService }
  };
})
@autobind
class Service extends Component {
  constructor(args) {
    super(args);
  }
  pageParams = queryString.parse(this.props.location.search);
  UNSAFE_componentWillMount() {
    if (Object.keys(this.pageParams).length) {
      this.props.dispatch(actions.fetchServiceById(this.pageParams.id));
    }
  }
  render() {
    return (
      <div className="service-comp"> Service component </div>
    );
  }
}

export default withRouter(Service);

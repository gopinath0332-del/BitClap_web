import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import queryString from 'query-string';

import "./service.scss";

/**
 * Service class
 *
 * @class Service
 * @extends {Component}
 */
class Service extends Component {
  constructor(args) {
    super(args);
    const pageParams = queryString.parse(this.props.location.search);
  }
  render() {
    return (
      <div className="service-comp"> Service component </div>
    );
  }
}

export default withRouter(Service);

import React, { Component, Fragment } from "react";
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

  pageParams = queryString.parse(this.props.location.search);

  constructor(args) {
    super(args);
  }
  UNSAFE_componentWillMount() {
    if (Object.keys(this.pageParams).length) {
      this.props.dispatch(actions.fetchServiceById(this.pageParams.id));
    }
  }
  render() {

    return (
      <div className="service-comp">
        {
          Object.keys(this.props.service).length >= 0 ?
            <Fragment>
              <div className="banner-image"
                style={{ backgroundImage: `url(./images/${this.props.service.imglarge})` }}>
                <div className="banner-wrapper">
                  <div className="service-title-block text-white text-center">
                    <h1>{this.props.service.sname}</h1>
                    <p>{this.props.service.sdesc}</p>
                  </div>
                </div>
              </div>
              <div className="content-view">
                <div className="row-layout">
                  <div className="desc-layout">
                    <div className="card service-desc">
                      <div className="card-body">
                        <h5 className="card-title"> How it works? / Description</h5>
                        <p className="card-text">{this.props.service.desc}</p>
                      </div>
                    </div>
                    <div className="serice-info">
                      <div className="card w-33 service-info-card rating-card">
                        <div className="card-body">
                          <h5 className="card-title">4.5/5</h5>
                          <div className="card-subtitle">10567 Ratings</div>
                          <p className="card-text">Average Rating from customer</p>
                        </div>
                      </div>
                      <div className="card w-33 service-info-card">
                        <div className="card-body">
                          <h5 className="card-title">50+</h5>
                          <p className="card-text">Successful Projects</p>
                        </div>
                      </div>
                      <div className="card w-33 service-info-card">
                        <div className="card-body">
                          <h5 className="card-title">150</h5>
                          <p className="card-text">Happy Customers</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="booking-layout">
                    <div className="card booking-info">
                      <h4 className="text-center"> Select Requirement</h4>
                      <div className="radio-btns text-center">
                        <div className="form-check form-check-inline">
                          <input className="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio1" value="option1" checked />
                          <label class="form-check-label" for="inlineRadio1">Enquiry</label>
                        </div>
                        <div className="form-check form-check-inline">
                          <input className="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio2" value="option1" />
                          <label class="form-check-label" for="inlineRadio2">Order</label>
                        </div>
                      </div>
                      <div className="contact-info">
                        <h5 className="text-center">Contact Details</h5>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Fragment> :
            <div>Select a Service</div>
        }
      </div>
    );
  }
}

export default withRouter(Service);

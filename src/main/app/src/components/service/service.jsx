import React, { Component, Fragment } from "react";
import { withRouter } from "react-router-dom";
import queryString from 'query-string';
import { connect } from "react-redux";
import { autobind } from 'core-decorators';
import classNames from 'classnames';
import Select from "react-select";

import "./service.scss";

import * as actions from "../../app/actions";
import InputMoment from '../datePicker/input-moment';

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
  timingOptions = [{
    value: "1", label: "9AM - 11AM"
  }, {
    value: "2", label: "11AM - 1PM"
  }, {
    value: "3", label: "1PM - 3PM"
  }, {
    value: "4", label: "3PM - 5PM"
  }, {
    value: "5", label: "5PM - 7PM"
  }];

  constructor(args) {
    super(args);
    this.state = {
      view: "contact"
    };
  }
  UNSAFE_componentWillMount() {
    if (Object.keys(this.pageParams).length) {
      this.props.dispatch(actions.fetchServiceById(this.pageParams.id));
    }
  }

  bookOrder() {
    this.setState({
      view: "summary"
    });
  }

  changeReq() {
    this.setState({
      view: "contact"
    });
  }

  componentDidMount() {
    // $('select').formSelect();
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
                      <div className={classNames("booking-contact", { "hide": this.state.view === "summary" })}>
                        {/* <h4 className=""> Select Requirement</h4> */}
                        {/* <div className="radio-btns text-center">
                          <div className="form-check form-check-inline">
                            <input className="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio1" value="option1" checked />
                            <label class="form-check-label" for="inlineRadio1">Enquiry</label>
                          </div>
                          <div className="form-check form-check-inline">
                            <input className="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio2" value="option1" />
                            <label class="form-check-label" for="inlineRadio2">Order</label>
                          </div>
                        </div> */}
                        <h4>Appointment Details</h4>
                        <div className="col col-md-12 appointment-details">
                          <div className="col col-md-4">
                            29-1-2019
                          </div>
                          <div className="col col-md-8">
                            <Select options={this.timingOptions}
                              defaultValue={1} />
                            {/* <div className="">
                              <select className="md-select">
                                <option value="" disabled selected>Timing</option>
                                <option value="1">9Am - 11Am</option>
                                <option value="2">11Am - 1PM</option>
                                <option value="3">1PM - 3PM</option>
                                <option value="4">3PM - 5PM</option>
                                <option value="5">5PM - 7PM</option>
                              </select>
                            </div> */}
                          </div>
                        </div>
                        <div className="contact-info">
                          <h5 className="">Contact Details</h5>
                          <div className="md-form">
                            <input type="text" className="form-control" />
                            <label>Fullname</label>
                          </div>
                          <div className="md-form">
                            <input className="form-control" type="text" />
                            <label>Address</label>
                          </div>
                          <div className="md-form">
                            <input className="form-control" type="text" />
                            <label>Phone</label>
                          </div>
                          <div className="md-form">
                            <input className="form-control" type="email" />
                            <label>Email</label>
                          </div>
                        </div>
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
                        <div className="button-bar text-center">
                          <button className="btn btn-blue waves-effect waves-light col col-9" onClick={this.bookOrder}>Book Order</button>
                        </div>
                      </div>
                      <div className={classNames("booking-summary", { "hide": this.state.view === "contact" })}>
                        <h4>Review Your Request</h4>
                        <div className="card book-timing summary-cards">
                          <div className="card-body">
                            <h4 className="card-title">Service Details</h4>
                            <p className="card-text"> Enquiry at 30-1-2019 between 11AM - 2PM</p>
                          </div>
                        </div>
                        <div className="card book-info summary-cards">
                          <div className="card-body">
                            <h4 className="card-title">Contact Details</h4>
                            <p className="card-text"> Name</p>
                            <p className="card-text"> email@gmail.com</p>
                            <p className="card-text"> Phone number</p>
                            <p className="card-text"> Address</p>
                          </div>
                        </div>
                        <div className="text-center">
                          <a href="#" onClick={this.changeReq}>Change Requirement</a>
                        </div>
                        <div className="button-bar text-center">
                          <button className="btn btn-success waves-effect waves-light col col-9" onClick={this.bookOrder}>Confirm Booking</button>
                        </div>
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

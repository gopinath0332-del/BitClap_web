import React, { Component, Fragment } from "react";
import { withRouter } from "react-router-dom";
import queryString from 'query-string';
import { connect } from "react-redux";
import { autobind } from 'core-decorators';
import classNames from 'classnames';
import Select from "react-select";
import moment from "moment";
import { Popover, Overlay, Form } from "react-bootstrap";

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

  defaultDate = moment();

  constructor(args) {
    super(args);
    this.state = {
      view: "contact",
      show: false,
      selectedDate: null,
      selectedTime: this.timingOptions[0],
      selectedType: "enquiry"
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

  getPopover() {
    return (
      <Popover title="title">Popover content</Popover>
    );
  }

  toggleCalendar() {
    this.setState({
      show: !this.state.show
    });
  }

  handleDateChange(m) {
    this.setState({
      selectedDate: m
    });
  }

  onTimeChange(selectedTime) {
    this.setState({ selectedTime });
  }

  handleTypeChange(evt){
    this.setState({
      selectedType: evt.target.value
    });
  }

  render() {
    const dateStr = (this.state.selectedDate || this.defaultDate).format("DD-MM-YYYY");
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
                        <h4>Appointment Details</h4>
                        <div className="col col-md-12 appointment-details">
                          <div className="col col-md-5 date-holder" ref={c => this.dateHolder = c}>
                            {dateStr} <i className="la la-calendar" onClick={this.toggleCalendar} />
                            <Overlay
                              show={this.state.show}
                              target={this.dateHolder}
                              placement="bottom"
                              rootClose
                              onHide={this.toggleCalendar}
                              container={this}>
                              <Popover>
                                <InputMoment moment={this.state.selectedDate || this.defaultDate}
                                  showTime={false}
                                  onChange={this.handleDateChange} />
                              </Popover>
                            </Overlay>
                          </div>
                          <div className="col col-md-7">
                            <Select options={this.timingOptions}
                              isSearchable={false}
                              placeholder={"Timing.."}
                              onChange={this.onTimeChange}
                            />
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
                        <Form.Check inline
                        checked={this.state.selectedType=="enquiry"}
                        label="Enquiry"
                        type="radio"
                        value="enquiry"
                        id="enquiry-radio"
                        onChange={this.handleTypeChange}
                         />
                        <Form.Check inline
                        label="Order"
                        type="radio"
                        value="order"
                        id="order-radio"
                        checked={this.state.selectedType=="order"}
                        onChange={this.handleTypeChange}
                        />
                          {/* <div className="form-check form-check-inline">
                            <input className="form-check-input"

                              type="radio"
                              name="inlineRadioOptions"
                              id="inlineRadio1"
                              value="Enquiry" checked />
                            <label className="form-check-label" htmlFor="inlineRadio1">Enquiry</label>
                          </div>
                          <div className="form-check form-check-inline">
                            <input className="form-check-input"
                              type="radio"
                              name="inlineRadioOptions"
                              id="inlineRadio2"
                              value="Order" />
                            <label className="form-check-label" htmlFor="inlineRadio2">Order</label>
                          </div> */}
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

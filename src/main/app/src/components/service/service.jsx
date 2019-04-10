import React, { Component, Fragment } from "react";
import { withRouter } from "react-router-dom";
import queryString from 'query-string';
import { connect } from "react-redux";
import { autobind } from 'core-decorators';
import classNames from 'classnames';
import Stepper from 'bs-stepper';
import Select from "react-select";
import moment from "moment";
import { Popover, Overlay, Form, Tabs, Tab } from "react-bootstrap";
import * as validator from "validator";

import "./service.scss";

import * as actions from "../../app/actions";
import InputMoment from '../datePicker/input-moment';
import FAQ from "./faq";
import Projects from "./projects";
import Review from "./review";
import DropDown from '../view/dropdown/Dropdown';

const Type = {
  "order": "Order",
  "enquiry": "Enquiry"
};

/**
 * Service class
 *
 * @class Service
 * @extends {Component}
 */
@connect((store) => {
  return {
    service: { ...store.currentService },
    app: { ...store.app }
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
      selectedTime: null,
      selectedType: Type.enquiry,
      fullname: "",
      address: "",
      email: "",
      phone: "",
      timeError: false,
      showDesc: false,
      selectedTab: "projects",
      selectedRequirements: {},
      selectedDropDown: {},
      workflowErrorMsg: "",
      step: 0
    };
  }
  UNSAFE_componentWillMount() {
    if (Object.keys(this.pageParams).length) {
      this.props.dispatch(actions.fetchServiceById(this.pageParams.id));
    }
  }

  componentDidMount() {
    const stepperEl = document.querySelector('#stepper1');
    this.stepper = new Stepper(document.querySelector('#stepper1'), {
      linear: true,
      animation: true
    });
    stepperEl.addEventListener('show.bs-stepper', (event) => {
      this.setState({
        step: event.detail.indexStep
      });
    });
  }

  validateBookInfo() {
    const { fullname, address, email, phone, selectedTime } = this.state;
    let hasError = false;

    if (!selectedTime) {
      this.setState({
        timeError: true
      });
      hasError = true;
    } else {
      this.setState({
        timeError: false
      });
    }

    if (!fullname) {
      $(this.fullname).addClass("invalid");
      hasError = true;
    }

    if (!address) {
      $(this.address).addClass("invalid");
      hasError = true;
    }

    if (!validator.isEmail(email)) {
      $(this.email).addClass("invalid");
      hasError = true;
    }

    if (!validator.isNumeric(phone) || phone.length > 10 || phone.length < 10) {
      $(this.phone).addClass("invalid");
      hasError = true;
    }

    if (hasError) {
      return true;
    }

    this.stepper.next();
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
    this.setState({ selectedTime, timeError: false });
  }

  handleTypeChange(evt) {
    const selectedType = evt.target.value;
    if (selectedType == Type.order && !this.props.app.username) {
      this.props.dispatch(actions.showLogin());
    }
    this.setState({
      selectedType
    });
  }

  onChangeForm(evt) {
    $(evt.target).removeClass("invalid");
    this.setState({
      [evt.target.id]: evt.target.value
    });
  }

  onTabSelect(selectedTab, evt) {
    this.setState({ selectedTab });
    const selector = `#${selectedTab}-pane`;
    $('html,body').animate({
      scrollTop: ($(selector).offset().top - 105)
    },
      'slow');
  }

  showDesc() {
    this.setState({
      showDesc: !this.state.showDesc
    });
  }

  handleReqChange({ target }) {
    let { selectedRequirements } = this.state;
    const value = target.value;
    if (target.checked) {
      selectedRequirements[value] = "";
    } else {
      delete selectedRequirements[target.value];
    }
    this.setState({
      selectedRequirements,
      workflowErrorMsg: ""
    });
  }

  handleReqOptions(selectedValue) {
    let { selectedDropDown = {}, selectedRequirements } = this.state;
    let [label, value] = selectedValue.value.split("-");
    selectedRequirements[label] = value;
    selectedDropDown[selectedValue.value] = selectedValue;
    this.setState({
      selectedDropDown,
      selectedRequirements,
      workflowErrorMsg: ""
    });
  }

  validateReq() {
    if (Object.keys(this.state.selectedRequirements).length > 0) {
      this.setState({
        workflowErrorMsg: ""
      });
      this.stepper.next();
    } else {
      this.setState({
        workflowErrorMsg: "Select a service"
      });
    }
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
                        <p className="card-text">
                          {`${this.props.service.desc}`.substring(0, 200)}
                          {
                            !this.state.showDesc && <a onClick={this.showDesc}>more...</a>
                          }
                          {
                            this.state.showDesc && <Fragment>{`${this.props.service.desc}`.substring(201)} <a onClick={this.showDesc}>less</a> </Fragment>
                          }
                        </p>
                      </div>
                    </div>
                    {/* <div className="serice-info">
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
                    </div> */}
                  </div>
                  <div className="booking-layout">
                    <div className="card booking-info">
                      <h4>Book Appointment</h4>
                      <div id="stepper1" className="bs-stepper">
                        <div className="bs-stepper-header">
                          <div className={classNames("step", { "completed": this.state.step > 0 })} data-target="#booking-detail">
                            <button className="step-trigger">
                              <span className="bs-stepper-circle">
                                <i className="la la-cart-plus" />
                              </span>
                              <span className="bs-stepper-label">Requirement</span>
                            </button>
                          </div>
                          <div className="line" />
                          <div className={classNames("step", { "completed": this.state.step > 1 })} data-target="#info-detail">
                            <button className="step-trigger">
                              <span className="bs-stepper-circle">
                                <i className="la la-thumb-tack" />
                              </span>
                              <span className="bs-stepper-label">Contact</span>
                            </button>
                          </div>
                          <div className="line" />
                          <div className={classNames("step", { "completed": this.state.step > 3 })} data-target="#summary-detail">
                            <button className="step-trigger">
                              <span className="bs-stepper-circle">
                                <i className="la la-book" />
                              </span>
                              <span className="bs-stepper-label">Summary</span>
                            </button>
                          </div>
                        </div>
                        <div className="bs-stepper-content">
                          <div id="booking-detail" className="content">
                            <div className="req-content">
                              {
                                Object.keys(this.props.service).length > 0 && this.props.service.requirements.map(item => (
                                  <div key={item.id} className="col col-md-4 item">
                                    <Form.Check inline
                                      label={item.label}
                                      value={item.label}
                                      onChange={this.handleReqChange}
                                    />
                                    {
                                      (item.options && item.options.length > 0) &&
                                      <DropDown options={item.options.map(val => {
                                        return {
                                          label: val,
                                          value: `${item.label}-${val}`
                                        };
                                      })}
                                        isSearchable={false}
                                        isClearable
                                        isDisabled={this.state.selectedRequirements[item.label] == undefined}
                                        className={classNames("req-option")}
                                        placeholder={item.label}
                                        onChange={this.handleReqOptions}
                                      />
                                    }
                                  </div>
                                ))
                              }
                              <div className="col col-md-12 button-bar">
                                {
                                  this.state.workflowErrorMsg.length > 0 &&
                                  <span className="text-danger">{this.state.workflowErrorMsg}</span>
                                }
                                <button className="btn btn-primary" onClick={this.validateReq}>{`Next`}</button>
                              </div>
                            </div>
                          </div>
                          <div id="info-detail" className="content">
                            <div className="booking-info">
                              <div className={classNames("booking-contact")}>
                                <div className="col col-md-12 appointment-details">
                                  <div className="col col-md-4 date-holder" ref={c => this.dateHolder = c}>
                                    <label>Date: </label>
                                    {dateStr} <i className="la la-calendar" onClick={this.toggleCalendar} />
                                    <Overlay
                                      show={this.state.show}
                                      target={this.dateHolder}
                                      placement="center"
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
                                  <div className="col col-md-7 time-clm">
                                    <label>Time:</label>
                                    <div className="col col-md-8">
                                      <Select options={this.timingOptions}
                                        isSearchable={false}
                                        className={classNames({ "red-outline": this.state.timeError })}
                                        placeholder={"Timing.."}
                                        onChange={this.onTimeChange}
                                      />
                                    </div>
                                  </div>
                                </div>
                                <div className="contact-info col col-md-12">
                                  <h5 className="">Contact Details</h5>
                                  <div className="col col-md-12">
                                    <div className="col col-md-4">
                                      <div className="md-form">
                                        <input type="text" className="form-control"
                                          onChange={this.onChangeForm}
                                          id="fullname"
                                          ref={c => this.fullname = c} />
                                        <label>Fullname</label>
                                      </div>
                                    </div>
                                    <div className="col col-md-4">
                                      <div className="md-form">
                                        <input className="form-control" type="text"
                                          onChange={this.onChangeForm}
                                          id="phone"
                                          ref={c => this.phone = c} />
                                        <label>Phone</label>
                                      </div>
                                    </div>
                                    <div className="col col-md-4">
                                      <div className="md-form">
                                        <input className="form-control" type="email"
                                          onChange={this.onChangeForm}
                                          id="email"
                                          ref={c => this.email = c} />
                                        <label>Email</label>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="md-form">
                                    <input className="form-control" type="text"
                                      onChange={this.onChangeForm}
                                      id="address"
                                      ref={c => this.address = c} />
                                    <label>Address</label>
                                  </div>

                                </div>
                                {/* <div className="radio-btns text-center">
                                  <Form.Check inline
                                    checked={this.state.selectedType === Type.enquiry}
                                    label="Enquiry"
                                    type="radio"
                                    value="Enquiry"
                                    id="enquiry-radio"
                                    onChange={this.handleTypeChange}
                                  />
                                  <Form.Check inline
                                    label="Order"
                                    type="radio"
                                    value="Order"
                                    id="order-radio"
                                    checked={this.state.selectedType === Type.order}
                                    onChange={this.handleTypeChange}
                                  />
                                </div>
                                <div className="button-bar text-center">
                                  <button className="btn btn-blue waves-effect waves-light col col-9" onClick={this.bookOrder}>{
                                    this.state.selectedType === Type.enquiry ? "Enquire Order" : "Book Order"
                                  }</button>
                                </div> */}
                              </div>
                            </div>
                            <div className="col col-md-12 button-bar">
                              {
                                this.state.workflowErrorMsg.length > 0 &&
                                <span className="text-danger">{this.state.workflowErrorMsg}</span>
                              }
                              <button className="btn btn-link" onClick={() => this.stepper.previous()}>{`Previous`}</button>
                              <button className="btn btn-primary" onClick={this.validateBookInfo}>{`Next`}</button>
                            </div>
                          </div>
                          <div id="summary-detail" className="content text-center">
                            <div className="col col-md-12 booking-summary ">
                              <div className="card book-timing summary-cards col co-md-8">
                                <div className="card-body">
                                  <h4 className="card-title">Service Details</h4>
                                  <p className="card-text desc-text"> {this.state.selectedType} at {dateStr} between {this.state.selectedTime ? this.state.selectedTime.label : ""}</p>
                                  <h5>Service:</h5>
                                  <ul className="req-items">
                                    {
                                      Object.keys(this.state.selectedRequirements).map((item, index) => (
                                        <li key={index}>
                                          {item}
                                          {this.state.selectedRequirements[item] &&
                                            <span> - {this.state.selectedRequirements[item]}
                                            </span>}
                                        </li>
                                      ))
                                    }
                                  </ul>
                                </div>
                              </div>
                              <div className="card book-info summary-cards col co-md-4">
                                <div className="card-body">
                                  <h4 className="card-title">Contact Details</h4>
                                  <p className="card-text"> {this.state.fullname}</p>
                                  <p className="card-text"> {this.state.email}</p>
                                  <p className="card-text"> {this.state.phone}</p>
                                  <p className="card-text"> {this.state.address}</p>
                                </div>
                              </div>
                            </div>
                            <div className="col col-md-12 button-bar">
                              {
                                this.state.workflowErrorMsg.length > 0 &&
                                <span className="text-danger">{this.state.workflowErrorMsg}</span>
                              }
                              <button className="btn btn-link" onClick={() => this.stepper.previous()}>{`Previous`}</button>
                              <button className="btn btn-success">{`Confirm Enquiry`}</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* <div className="card booking-info">
                      <div className={classNames("booking-contact", { "hide": this.state.view === "summary" })}>
                        <h4>Book Appointment</h4>
                        <div className="col col-md-12 appointment-details">
                          <div className="col col-md-4 date-holder" ref={c => this.dateHolder = c}>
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
                              className={classNames({ "red-outline": this.state.timeError })}
                              placeholder={"Timing.."}
                              onChange={this.onTimeChange}
                            />
                          </div>
                        </div>
                        <div className="contact-info">
                          <h5 className="">Contact Details</h5>
                          <div className="md-form">
                            <input type="text" className="form-control"
                              onChange={this.onChangeForm}
                              id="fullname"
                              ref={c => this.fullname = c} />
                            <label>Fullname</label>
                          </div>
                          <div className="md-form">
                            <input className="form-control" type="text"
                              onChange={this.onChangeForm}
                              id="address"
                              ref={c => this.address = c} />
                            <label>Address</label>
                          </div>
                          <div className="md-form">
                            <input className="form-control" type="text"
                              onChange={this.onChangeForm}
                              id="phone"
                              ref={c => this.phone = c} />
                            <label>Phone</label>
                          </div>
                          <div className="md-form">
                            <input className="form-control" type="email"
                              onChange={this.onChangeForm}
                              id="email"
                              ref={c => this.email = c} />
                            <label>Email</label>
                          </div>
                        </div>
                        <div className="radio-btns text-center">
                          <Form.Check inline
                            checked={this.state.selectedType === Type.enquiry}
                            label="Enquiry"
                            type="radio"
                            value="Enquiry"
                            id="enquiry-radio"
                            onChange={this.handleTypeChange}
                          />
                          <Form.Check inline
                            label="Order"
                            type="radio"
                            value="Order"
                            id="order-radio"
                            checked={this.state.selectedType === Type.order}
                            onChange={this.handleTypeChange}
                          />
                        </div>
                        <div className="button-bar text-center">
                          <button className="btn btn-blue waves-effect waves-light col col-9" onClick={this.bookOrder}>{
                            this.state.selectedType === Type.enquiry ? "Enquire Order" : "Book Order"
                          }</button>
                        </div>
                      </div>
                      <div className={classNames("booking-summary", { "hide": this.state.view === "contact" })}>
                        <h4>Review Your Request</h4>
                        <div className="card book-timing summary-cards">
                          <div className="card-body">
                            <h4 className="card-title">Service Details</h4>
                            <p className="card-text desc-text"> {this.state.selectedType} at {dateStr} between {this.state.selectedTime ? this.state.selectedTime.label : ""}</p>
                          </div>
                        </div>
                        <div className="card book-info summary-cards">
                          <div className="card-body">
                            <h4 className="card-title">Contact Details</h4>
                            <p className="card-text"> {this.state.fullname}</p>
                            <p className="card-text"> {this.state.email}</p>
                            <p className="card-text"> {this.state.phone}</p>
                            <p className="card-text"> {this.state.address}</p>
                          </div>
                        </div>
                        <div className="text-center">
                          <a href="#" onClick={this.changeReq}>Change Requirement</a>
                        </div>
                        <Form.Group controlId="bookingForm.textArea">
                          <Form.Label>Comment</Form.Label>
                          <Form.Control as="textarea" rows="2" resize={false} />
                        </Form.Group>

                        <div className="button-bar text-center">
                          <button className="btn btn-success waves-effect waves-light col col-9" onClick={this.bookOrder}>Confirm Booking</button>
                        </div>
                      </div>
                    </div> */}
                  </div>
                </div>
                <div className="row-layout">
                  <div className="tabs">
                    <nav className="nav nav-tabs card">
                      <a onClick={this.onTabSelect.bind(this, "projects")}
                        className={classNames("nav-item nav-link", {
                          "active": this.state.selectedTab === "projects"
                        })}>Projects</a>
                      <a onClick={this.onTabSelect.bind(this, "faq")}
                        className={classNames("nav-item nav-link", {
                          "active": this.state.selectedTab === "faq"
                        })}>FAQ</a>
                      <a onClick={this.onTabSelect.bind(this, "reviews")}
                        className={classNames("nav-item nav-link", {
                          "active": this.state.selectedTab === "reviews"
                        })}>Reviews</a>
                    </nav>
                    <div className="tab-content">
                      <div className="tab-gap" />
                      <div className="tab-pane active show card" id="projects-pane">
                        <Projects />
                      </div>
                      <div className="tab-gap" />
                      <div className="tab-pane active show card" id="faq-pane">
                        <FAQ />
                      </div>
                      <div className="tab-gap" />
                      <div className="tab-pane active show card" id="reviews-pane">
                        <Review />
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

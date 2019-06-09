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
import { PulseLoader } from "react-spinners";

import "./service.scss";

import * as actions from "../../app/actions";
import InputMoment from '../datePicker/input-moment';
import FAQ from "./faq";
import Projects from "./projects";
import Review from "./review";
import DropDown from '../view/dropdown/Dropdown';

import * as apiService from "../../app/services";
import Otp from '../view/otp/Otp';
import Util from '../../app/utilities';
import DatePicker from '../view/datePicker/DatePicker';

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
    app: { ...store.app },
    userProfile: store.userProfile
  };
})
@autobind
class Service extends Component {

  pageParams = queryString.parse(this.props.location.search);

  descCharLength = 550;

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
  stateProps = {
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
    workflowSuccessMsg: "",
    step: 0,
    otp: null,
    addInfo: null
  }
  constructor(args) {
    super(args);
    let stateProps = {
      ...this.stateProps
    };
    if (this.props.userProfile && Object.keys(this.props.userProfile).length > 0) {
      const { userProfile } = this.props;
      stateProps = {
        ...stateProps,
        fullname: `${userProfile.firstname} ${userProfile.lastname}`,
        address: userProfile.address,
        email: userProfile.email,
        phone: `${userProfile.phone_mobile}`
      };
    }
    this.state = stateProps;
  }
  UNSAFE_componentWillMount() {
    if (Object.keys(this.pageParams).length) {
      this.props.dispatch(actions.fetchServiceById(this.pageParams.id));
    }
  }
  UNSAFE_componentWillReceiveProps(nextProps) {
    if (nextProps.userProfile && Object.keys(nextProps.userProfile).length > 0) {
      const { userProfile } = nextProps;
      const stateProps = {
        fullname: userProfile.lastname ? `${userProfile.firstname} ${userProfile.lastname}` : `${userProfile.firstname}`,
        address: userProfile.address,
        email: userProfile.email,
        phone: `${userProfile.phone_mobile}`
      };
      this.setState({ ...stateProps });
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
        step: event.detail.indexStep,
        workflowErrorMsg: "",
        workflowSuccessMsg: "",
      });
    });
  }

  resetState() {
    this.setState({
      ...this.stateProps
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

    /*if (!address) {
      $(this.address).addClass("invalid");
      hasError = true;
    }*/

    if (email && !validator.isEmail(email)) {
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

  handleDateChange(day) {
    this.setState({
      selectedDate: moment(day)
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
      scrollTop: ($(selector).offset().top - 118)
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

  onOtherComments(prop, evt) {
    let { selectedRequirements } = this.state;
    selectedRequirements[prop] = evt.target.value;
    this.setState({
      selectedRequirements
    });
  }

  generalComments(e) {
    this.setState({
      addInfo: e.target.value
    });
  }

  validateReq() {
    if (Object.keys(this.state.selectedRequirements).length > 0) {
      this.setState({
        workflowErrorMsg: ""
      });
      const otherValue = this.state.selectedRequirements["Others"];
      if (otherValue != undefined) {
        if (otherValue.length === 0) {
          this.setState({
            workflowErrorMsg: "please specify you other requirements"
          });
          return;
        }
      }
      this.stepper.next();
    } else {
      this.setState({
        workflowErrorMsg: "Select a service"
      });
    }
  }

  placeOrder() {
    if (!Util.getUsername() && !this.state.otp) {
      this.setState({
        showOtp: true
      });
      return;
    }
    if (!Util.getUsername()) {
      this.props.dispatch(actions.doUserLogin({
        mobile: this.state.phone,
        otp: this.state.otp
      })).then(response => {
        setTimeout(() => {
          this.createEnquiry();
        }, 1000);
      });
      return;
    }
    this.createEnquiry();
  }

  createEnquiry() {
    const payload = {
      service: {
        "sid": this.pageParams.id
      },
      userProfile: {
        "firstname": this.state.fullname,
        "email": this.state.email,
        "phone_mobile": this.state.phone,
        "address": this.state.address
      },
      "enquiry_desc": this.state.addInfo,
      eDate: this.state.selectedDate,
      eTime: this.state.selectedTime.label,
      requirments: Object.keys(this.state.selectedRequirements).map(item => ({
        "sub_service_name": item,
        "sub_service_type": this.state.selectedRequirements[item]
      })),
      // placedOn: (this.state.selectedDate || this.defaultDate).format("DD-MM-YYYY"),
      // description: Object.keys(this.state.selectedRequirements).map(item => `${item} - ${this.state.selectedRequirements[item]}`).join("##"),
      // status: "placed",
      // deliveryAddres: "",
      // url: "electrical_700_400.jpg",
      // isCancellable: true
    };
    apiService.placeOrder(payload).then(response => {
      this.setState({
        workflowErrorMsg: "",
        workflowSuccessMsg: response.data.message,
        showOtp: false,
        otp: null
      });
      setTimeout(() => {
        this.props.history.push("/cart");
      }, 500);
    }).catch(error => {
      this.setState({
        workflowErrorMsg: "Failed to place order. Try again later.",
        workflowSuccessMsg: "",
        showOtp: false,
        otp: null
      });
    });
    this.props.dispatch(actions.updateEnqCount(payload));
  }

  onOtpChange(otp) {
    this.setState({
      otp
    });
  }

  getTimeOptions() {
    if (this.state.selectedDate && this.state.selectedDate.diff(moment(), "hours") > 0) {
      return this.timingOptions;
    }
    const hr = moment().format("H");
    let times = this.timingOptions;
    if (hr >= 11 && hr <= 13) {
      times = this.timingOptions.filter((item, index) => index > 1);
    } else if (hr >= 13 && hr <= 15) {
      times = this.timingOptions.filter((item, index) => index > 2);
    } else if (hr >= 15 && hr <= 17) {
      times = this.timingOptions.filter((item, index) => index > 3);
    } else if (hr >= 17 && hr <= 19) {
      times = this.timingOptions.filter((item, index) => index > 3);
    }
    return times;
  }

  render() {
    const dateStr = (this.state.selectedDate || this.defaultDate).format("DD-MM-YYYY");
    const buttonStatus = Util.getUsername() ? false : !this.state.otp;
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
                    <p>
                      <ul>{this.props.service.sdesc &&
                        this.props.service.sdesc
                          .split(Util.appDelimiter)
                          .map((item, index) => (<li key={index}>{item}</li>))}</ul></p>
                  </div>
                </div>
              </div>

              <div className={classNames("content-view")}>
                <div className="row-layout">
                  <div className="desc-layout">
                    <div className="card service-desc">
                      <div className="card-body">
                        {/* <h5 className="card-title"> How it works? / Description</h5> */}
                        <p className="card-text">
                          {`${this.props.service.pdesc}`.substring(0, this.descCharLength)}
                          {
                            !this.state.showDesc && <a onClick={this.showDesc}>more...</a>
                          }
                          {
                            this.state.showDesc && <Fragment>{`${this.props.service.pdesc}`.substring((this.descCharLength + 1))} <a onClick={this.showDesc}>less</a> </Fragment>
                          }
                        </p>
                      </div>
                    </div>
                    <div className="card how-works">
                      <div className="card-body">
                        <h5 className="card-title"> How it works? / Description</h5>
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
                          <div className={classNames("step",
                            {
                              "completed": this.state.step > 0,
                              "first": this.state.step === 0
                            })} data-target="#booking-detail">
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
                                (Object.keys(this.props.service).length > 0) && this.props.service.options.map((item) => (
                                  <div key={item.id} className="col col-md-4 item">
                                    <Form.Check inline
                                      label={item.sub_service_name}
                                      value={item.sub_service_name}
                                      onChange={this.handleReqChange}
                                    />
                                    {
                                      (item.service_type != undefined && item.service_type.length > 0) &&
                                      <DropDown options={item.service_type.map(val => {
                                        return {
                                          label: val,
                                          value: `${item.sub_service_name}-${val}`
                                        };
                                      })}
                                        isSearchable={false}
                                        isClearable
                                        isDisabled={this.state.selectedRequirements[item.sub_service_name] == undefined}
                                        className={classNames("req-option")}
                                        placeholder={item.sub_service_name}
                                        onChange={this.handleReqOptions}
                                      />
                                    }{
                                      (item.sub_service_name.toLowerCase() == "others" && item.sub_service_name in this.state.selectedRequirements) &&
                                      <div className="md-form">
                                        {/* <input type="text"
                                          onChange={this.onOtherComments.bind(this, item.label)}
                                          placeholder={item.label}
                                          value={this.state.selectedRequirements[item.label] || ""}
                                          className="form-control other-comments" /> */}

                                        <textarea className="md-textarea form-control other-comments"
                                          rows="3"
                                          onChange={this.onOtherComments.bind(this, item.sub_service_name)}
                                          placeholder={item.sub_service_name}
                                          value={this.state.selectedRequirements[item.sub_service_name] || ""}
                                        />
                                      </div>
                                    }
                                  </div>
                                ))
                              }
                              <div className="col col-md-12 item">
                                <div className="md-form">
                                  <textarea className="md-textarea form-control general-comments"
                                    rows="3"
                                    onChange={this.generalComments}
                                  />
                                  <label> Additional Information</label>
                                </div>
                              </div>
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
                                  <div className="col col-md-5 date-holder" ref={c => this.dateHolder = c}>
                                    <label>Appointment Date: </label>
                                    <DatePicker onChange={this.handleDateChange} />
                                  </div>
                                  <div className="col col-md-7 time-clm">
                                    <label>Appointment Time:
                                      <span className="mandatory">*</span>
                                    </label>
                                    <div className="col col-md-8">
                                      <Select options={this.getTimeOptions()}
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
                                          value={this.state.fullname}
                                          id="fullname"
                                          ref={c => this.fullname = c} />
                                        <label className={classNames({ "active": this.state.fullname })}>Fullname
                                        <span className="mandatory">*</span>
                                        </label>
                                      </div>
                                    </div>
                                    <div className="col col-md-4">
                                      <div className="md-form">
                                        <input className="form-control" type="text"
                                          onChange={this.onChangeForm}
                                          value={this.state.phone}
                                          id="phone"
                                          ref={c => this.phone = c} />
                                        <label className={classNames({ "active": this.state.phone })}>Phone
                                        <span className="mandatory">*</span>
                                        </label>
                                      </div>
                                    </div>
                                    <div className="col col-md-4">
                                      <div className="md-form">
                                        <input className="form-control" type="email"
                                          onChange={this.onChangeForm}
                                          value={this.state.email}
                                          id="email"
                                          ref={c => this.email = c} />
                                        <label className={classNames({ "active": this.state.email })} >Email</label>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="md-form">
                                    <input className="form-control" type="text"
                                      onChange={this.onChangeForm}
                                      value={this.state.address}
                                      id="address"
                                      ref={c => this.address = c} />
                                    <label className={classNames({ "active": this.state.address })}>Address</label>
                                  </div>

                                </div>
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
                            <div className="col col-md-12 button-bar final-bar">
                              {
                                (this.state.showOtp || !Util.getUsername()) &&
                                <Otp
                                  onChange={this.onOtpChange}
                                  phone={this.state.phone} />
                              }

                              {
                                this.state.workflowErrorMsg.length > 0 &&
                                <span className="text-danger">{this.state.workflowErrorMsg}</span>
                              }
                              {
                                this.state.workflowSuccessMsg.length > 0 &&
                                <span className="text-success">{this.state.workflowSuccessMsg}</span>
                              }
                              <div className="button-items">
                                <button className="btn btn-link"
                                  onClick={() => this.stepper.previous()}>{`Previous`}</button>
                                <button className="btn btn-success confirm-button"
                                  disabled={buttonStatus}
                                  onClick={this.placeOrder}>
                                  Confirm Enquiry
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row-layout">
                  <div className="tabs">
                    <nav className="nav nav-tabs card">
                      {(this.props.service.project && this.props.service.project.length > 0) &&
                        <a onClick={this.onTabSelect.bind(this, "projects")}
                          className={classNames("nav-item nav-link", {
                            "active": this.state.selectedTab === "projects"
                          })}>Projects</a>
                      }
                      {
                        (this.props.service.faq && this.props.service.faq.length) &&
                        <a onClick={this.onTabSelect.bind(this, "faq")}
                          className={classNames("nav-item nav-link", {
                            "active": this.state.selectedTab === "faq"
                          })}>FAQ</a>

                      }

                      {(this.props.service.reviews && this.props.service.reviews.length > 0) &&
                        <a onClick={this.onTabSelect.bind(this, "reviews")}
                          className={classNames("nav-item nav-link", {
                            "active": this.state.selectedTab === "reviews"
                          })}>Reviews</a>
                      }
                      <a onClick={this.onTabSelect.bind(this, "whyBitclap")}
                        className={classNames("nav-item nav-link", {
                          "active": this.state.selectedTab === "whyBitclap"
                        })}>Why Bitclap</a>
                    </nav>
                    <div className="tab-content">
                      <div className="tab-gap" />
                      {
                        (this.props.service.project && this.props.service.project.length) &&
                        <div className="tab-pane active show card" id="projects-pane">
                          <Projects items={this.props.service.project || []} />
                        </div>
                      }

                      <div className="tab-gap" />
                      {
                        (this.props.service.faq && this.props.service.faq.length) &&
                        <div className="tab-pane active show card" id="faq-pane">
                          <FAQ items={this.props.service.faq || []} />
                        </div>
                      }

                      <div className="tab-gap" />
                      {
                        (this.props.service.reviews && this.props.service.reviews.length) &&
                        <div className="tab-pane active show card" id="reviews-pane">
                          <Review items={this.props.service.reviews || []} />
                        </div>
                      }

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

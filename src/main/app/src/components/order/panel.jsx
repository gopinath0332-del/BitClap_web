import React, { Component, Fragment } from "react";
import classnames from 'classnames';
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';
import { LazyLoadImage } from 'react-lazy-load-image-component';

import * as apiService from "../../app/services";
import Feedback from './Feedback';
import "./order.scss";
import Util from '../../app/utilities';


@autobind
class Panel extends Component {
  state = {
    orderMsg: "",
    orderStatus: "text-success",
    showFeedback: false,
    showCancelFeedback: false
  };

  onOrder() {
    this.props.isAdmin ? this.redirectUpdateOrder() : this.props.onOrderDetail(this.props.id);
  }

  confirmBooking() {
    if (this.props.isAdmin) {
      apiService.confirmAdminEnquiry({ "eid": this.props.id }).then(response => {
        this.setState({
          orderMsg: response.data.message,
          orderStatus: response.data.error ? "text-danger" : "text-success"
        });
        !response.data.error && setTimeout(() => {
          this.props.refreshOrders && this.props.refreshOrders();
        }, 1000);
        Util.lowerEnqCount();
      }).catch(error => {
        console.log("Error ", error);
        this.setState({
          orderMsg: "Order failed. Experts will reach you shortly",
          orderStatus: "text-danger"
        });
      });
    } else {
      apiService.confirmOrder({ "eid": this.props.id }).then(response => {
        this.setState({
          orderMsg: response.data.message,
          orderStatus: response.data.error ? "text-danger" : "text-success"
        });
        !response.data.error && setTimeout(() => {
          this.props.refreshOrders && this.props.refreshOrders();
        }, 100);
        Util.lowerEnqCount();
      }).catch(error => {
        console.log("Error ", error);
        this.setState({
          orderMsg: "Order failed. Experts will reach you shortly",
          orderStatus: "text-danger"
        });
      });
    }

  }

  collectCancelReason() {
    this.setState({
      showCancelFeedback: true
    });
  }

  cancelOrder() {
    const payload = { "eid": this.props.id, "creason": this.cancelReason.value };
    apiService.cancelOrder(payload).then(response => {
      this.setState({
        orderMsg: response.data.message,
        orderStatus: response.data.error ? "text-danger" : "text-success"
      });
      setTimeout(() => {
        this.props.refreshOrders && this.props.refreshOrders();
      }, 100);
    }).catch(error => {
      //TODO: show error message once delete is accepted.
      this.setState({
        orderMsg: "Cancel Failed. Experts will reach you shortly",
        orderStatus: "text-danger"
      });
    });
  }

  redirectUpdateOrder() {
    this.props.updateOrder && this.props.updateOrder(this.props.id);
  }

  onReview() {
    this.setState({
      showFeedback: true
    });
  }

  closeReview() {
    this.setState({
      showFeedback: false
    })
  }

  render() {
    return (<div className="panel panel-default card">
      <div className="panel-heading">
        <div className="left-menu">
          <div className="item">
            <div className="order-title">Placed Date</div>
            <div className="order-label">{this.props.placedOn}</div>
          </div>
          {/* <div className="item">
            <div className="order-title">Total</div>
            <div className="order-label">
              <span>&#8377;</span>{this.props.total}
            </div>
          </div> */}
          <div className="item">
            <div className="order-title">Placed by</div>
            <div className="order-label">{this.props.clientName}</div>
          </div>
          {
            (this.props.orderId || this.props.isAdmin) &&
            <div className="item">
              <div className="order-title">Order # {this.props.orderId || this.props.eid}</div>
              {
                this.props.isOrder ?
                <button className="btn btn-link" onClick={this.onOrder}>Order Details</button> :
                <button className="btn btn-link" onClick={this.onOrder}>Enquiry Details</button>
              }

            </div>
          }
          {
            this.props.aDate &&
            <div className="item">
              <div className="order-title">Appointment Date</div>
              <div className="order-label">{this.props.aDate}</div>
            </div>
          }
          {
            this.props.eTime &&
            <div className="item">
              <div className="order-title">Appointment Time</div>
              <div className="order-label">{this.props.eTime}</div>
            </div>
          }
          {
            (!this.props.isOrder && !this.props.isAdmin) &&
            <div className="item">
              <div className="order-title">Enquiry Id</div>
              <div className="order-label">{this.props.eid}</div>
            </div>

          }
        </div>
        <div className="right-menu">
          <div className="stepper-item item">
            <div className="bs-stepper" ref={c => this.stepperDom = c}>
              <div className="bs-stepper-header">
                {
                  (this.props.status.toLowerCase() === "cancelled" || this.props.isactive === false) ?
                    <div className="step cancelled">
                      <div className="step-trigger" >
                        <span className="bs-stepper-circle"><i className="la la-close" /></span>
                        <span className="bs-stepper-label">Cancelled</span>
                      </div>
                    </div> :
                    <Fragment>
                      <div className={classnames("step",
                        {
                          "active": this.props.status.toLowerCase() == "placed",
                          "completed": (this.props.status.toLowerCase() == "completed" || this.props.status.toLowerCase() == "processing" || this.props.status.toLowerCase() == "accepted")
                        })}>
                        <div className="step-trigger" >
                          <span className="bs-stepper-circle"><i className="la la-info" /></span>
                          <span className="bs-stepper-label">Placed</span>
                        </div>
                      </div>
                      <div className="line" />
                      <div className={classnames("step",
                        {
                          "active": this.props.status.toLowerCase() == "accepted",
                          "completed": (this.props.status.toLowerCase() == "completed" || this.props.status.toLowerCase() == "processing")
                        })}>
                        <div className="step-trigger" >
                          <span className="bs-stepper-circle"><i className="la la-rocket" /></span>
                          <span className="bs-stepper-label">Surveyor visit</span>
                        </div>
                      </div>
                      <div className="line" />
                      <div className={classnames("step",
                        {
                          "active": this.props.status.toLowerCase() == "processing",
                          "completed": this.props.status.toLowerCase() == "completed"
                        })}>
                        <div className="step-trigger">
                          <span className="bs-stepper-circle"><i className="la la-hourglass-2" /></span>
                          <span className="bs-stepper-label">Processing</span>
                        </div>
                      </div>
                      <div className="line" />
                      <div className={classnames("step",
                        { "completed": this.props.status.toLowerCase() == "completed" })}>
                        <div className="step-trigger">
                          <span className="bs-stepper-circle"><i className="la la-check" /></span>
                          <span className="bs-stepper-label">Completed</span>
                        </div>
                      </div>
                    </Fragment>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="panel-body">
        <div className="left-content">
          <div className="item">
            <LazyLoadImage className="order-img"
              src={`./images/${this.props.url}`} />
          </div>
          <div className="item">
            <div className="item-content">
              <label className="label-title">{this.props.service_name || this.props.service.sname} Requirements:</label>
              <ul>
                {this.props.description && this.props.description.split("##").map(item => (
                  <li>{item}</li>))}
              </ul>
            </div>
            {
              this.props.enquiry_desc &&
              <div className="item-content">
                <span className="label">
                  Description:
                </span>
                <span className="label-data">
                  {this.props.enquiry_desc}
                </span>
              </div>
            }
            {
              this.props.orderId &&
              <Fragment>
                <button className="btn-link btn">Final Quote
                <i className="la la-file-pdf-o file-icon" />
                </button>
              </Fragment>
            }
            <div className="item-content">
              <span className="label">Expert Name: </span>
              <span className="label-data">{(this.props.surveyorName || this.props.supervisor) ? (this.props.surveyorName || this.props.supervisor) : "Not Assigned"}</span>
            </div>



          </div>
        </div>
        <div className="right-content">
          { /*
            this.props.eDate &&
            <div className="item">
              <span className="label"> Enquiry Date: </span>
              <span className="label-data">{this.props.eDate}</span>
            </div>
            */
          }
          {
            (this.props.isOrder) &&
            <div className="item">
              <span className="label"> Confirmed Date: </span>
              <span className="label-data">{this.props.confirmDate}</span>
            </div>
          }
          {
            this.props.orderId && <div className="item">
              <span className="label"> Start Date: </span>
              <span className="label-data"> {this.props.startDate}</span>
            </div>
          }
          {
            (this.props.status.toLowerCase() !== "completed" && this.props.status.toLowerCase() !== "processing" && this.props.isAdmin) &&
            <div className="item">
              <button className="btn btn-primary" onClick={this.redirectUpdateOrder}>Update</button>
            </div>
          }
          {
            (this.props.status.toLowerCase() === "completed" && !this.props.isAdmin) &&
            <div className="item">
              <button className="btn btn-link" onClick={this.onReview}>Write Review</button>
            </div>
          }
          {
            (this.props.status.toLowerCase() === "placed" || this.props.status.toLowerCase() === "accepted") &&
            <div className="item">
              {
                this.state.orderMsg && <span className={this.state.orderStatus}>
                  <i className={classnames("la", {
                    "la-check-circle-o": this.state.orderStatus == "text-success",
                    "la-times-circle": this.state.orderStatus != "text-success"
                  })} /> {this.state.orderMsg}
                </span>
              }
              <div className="button-bar">
                {
                  this.state.showCancelFeedback ?
                    <div className="cancel-reason">
                      <div className="md-form">
                        <textarea rows="3" className="form-control md-textarea" ref={c => this.cancelReason = c} />
                        <label> Cancel reason </label>
                      </div>
                      <button className="btn btn-danger" onClick={this.cancelOrder}>Cancel Booking</button>
                    </div> :
                    <Fragment>
                      {
                        !this.props.isOrder &&
                        <Fragment>
                          <button className="btn btn-link" onClick={this.collectCancelReason}>Cancel</button>
                          <button className="btn btn-info" onClick={this.confirmBooking}>Confirm Booking</button>
                        </Fragment>
                      }
                    </Fragment>
                }
              </div>
            </div>
          }

          {
            this.state.showFeedback &&
            <Feedback {...this.props}
              refreshOrders={this.props.refreshOrders}
              onClose={this.closeReview} />
          }

        </div>
      </div>
    </div>);
  }
}

Panel.defaultProps = {
  isOrder: false
};

export default withRouter(Panel);

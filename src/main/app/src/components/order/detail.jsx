import React, { Component, Fragment } from "react";
import { PulseLoader } from "react-spinners";
import classnames from 'classnames';


import * as services from "../../app/services";
import * as data from "../../app/data.js";

class OrderDetail extends Component {
  constructor(args) {
    super(args);
    this.state = {
      detail: {},
      loader: true
    };
  }
  componentDidMount() {
    services.getOrderId(this.props.orderId).then(({ data }) => {
      this.setState({
        detail: {
          ...data
        },
        loader: false
      });
    }).catch(e => {
      console.error("Error in fetching order details ", e);
      this.setState({ loader: false });
    });
  }
  render() {
    return (
      <div className="order-detail">
        <div className="order-content card">
          <div className="order-title">
            <i className="la la-long-arrow-left" onClick={this.props.onBack} />
            <h4 className="detail-title">Order Detail {
              this.state.detail.orderId && <span>
                - #{this.state.detail.orderId}
              </span>
            }</h4>
          </div>
          {
            this.state.loader ?
              <PulseLoader
                sizeUnit={"px"}
                size={15}
                color={'#2bbbad'}
                loading={this.state.loader}
              /> :
              <div className="col col-md-12 booking-detail">
                <div className="col col-md-7">
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Order ID:</label>
                    <div>{this.state.detail.orderId}</div>
                  </div>
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Booking Date:</label>
                    <div>{this.state.detail.placedOn}</div>
                  </div>
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Status:</label>
                    <div>{this.state.detail.status}</div>
                  </div>
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Start Date:</label>
                    <div>{this.state.detail.startDate}</div>
                  </div>
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Confirmed Date:</label>
                    <div>{this.state.detail.confirmDate}</div>
                  </div>
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Expert Name:</label>
                    <div>{this.state.detail.supervisor}</div>
                  </div>
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Expected Date Completion:</label>
                    <div>{this.state.detail.workcompletiondate}</div>
                  </div>
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Job Description:</label>
                    <div>
                      <ul>
                        {
                          this.state.detail.requirments && this.state.detail.requirments.map((item, index) => (<li key={index}>{`${item.sub_service_name} - ${item.sub_service_type}`}</li>))
                        }</ul>
                    </div>
                  </div>
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Address:</label>
                    <div>{this.state.detail.up.address}</div>
                  </div>
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Customer Remarks:</label>
                    <div>{this.state.detail.description}</div>
                  </div>
                </div>
                <div className="col col-md-5">
                  <div className="bs-stepper vertical">
                    <div className="bs-stepper-header">
                      {
                        this.state.detail.od && this.state.detail.od.reverse().map((item, index) => (
                          <Fragment key={index}>
                            <div key={index} className={classnames("step", {
                              "active": (index === 0),
                              "completed": ((index !== 0 && index !== this.state.detail.od.length) || item.status === "completed")

                            })}>
                              <div className="step-trigger">
                                <span className="bs-stepper-circle">{(this.state.detail.od.length - index)}</span>
                                <span className="bs-stepper-label">
                                  <p className="label-title">{item.status}</p>
                                  <p>{item.label}</p>
                                  <p>{item.date}</p>
                                </span>
                              </div>
                            </div>
                            {
                              (index + 1) != this.state.detail.od.length &&
                              <div className="line" />
                            }
                          </Fragment>
                        ))
                      }
                    </div>
                  </div>
                </div>
              </div>
          }
        </div>
      </div>
    );
  }
}

export default OrderDetail;

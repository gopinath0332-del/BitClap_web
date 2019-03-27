import React, { Component, Fragment } from "react";
import { ScaleLoader } from "react-spinners";
import classnames from 'classnames';


import * as services from "../../app/services";
import * as data from "../../app/data.js";

class OrderDetail extends Component {
  constructor(args) {
    super(args);
    this.state = {
      detail: data.orderDetail,
      loader: true
    };
  }
  componentDidMount() {
    services.getServiceById(this.props.orderId).then(({ data }) => {
      this.setState({
        detail: data,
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
            <i className="la la-long-arrow-left" onClick={this.props.onBack}/>
            <h4 className="detail-title">Booking Detail</h4>
          </div>
          {
            this.state.loader ?
              <ScaleLoader
                sizeUnit={"px"}
                size={150}
                color={'#2bbbad'}
                loading={this.state.loader}
              /> :
              <div className="col col-md-12 booking-detail">
                <div className="col col-md-7">
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Booking ID:</label>
                    <div>{this.state.detail.id}</div>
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
                    <label className="col col-md-6">Confirmed Date:</label>
                    <div>{this.state.detail.confirmDate}</div>
                  </div>
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Expected Date Completion:</label>
                    <div>{this.state.detail.eta}</div>
                  </div>
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Job Description:</label>
                    <div>{this.state.detail.jobDesc}</div>
                  </div>
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Address:</label>
                    <div>{this.state.detail.address}</div>
                  </div>
                  <div className="row col col-md-12">
                    <label className="col col-md-6">Customer Remarks:</label>
                    <div>{this.state.detail.remarks}</div>
                  </div>
                </div>
                <div className="col col-md-5">
                  <div className="bs-stepper vertical">
                    <div className="bs-stepper-header">
                      {
                        this.state.detail.details.map((item, index) => (
                          <Fragment key={index}>
                            <div key={index} className={classnames("step", {
                              "completed": (index === 0 || item.status === "completed"),
                              "active": (item.status && item.status != "completed")
                            })}>
                              <div className="step-trigger">
                                <span className="bs-stepper-circle">{(index + 1)}</span>
                                <span className="bs-stepper-label">{item.label}</span>
                              </div>
                            </div>
                            {
                              (index + 1) != this.state.detail.details.length &&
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

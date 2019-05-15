import React, { Component } from "react";
import { autobind } from 'core-decorators';

import * as service from "../../../app/services";

@autobind
class Info extends Component {
  cancelOrder(){
    service.cancelOrder({"eid": this.props.id}).then(response=>{
      this.props.fetchOrders();
    });
  }
  render() {
    return (<div className="order-info card">
      <div className="order-title card-title">
        <i className="la la-long-arrow-left" onClick={this.props.onBack} />
        <h4 className="detail-title">Order Info {`- #${this.props.id}`}</h4>
      </div>
      <div className="card-body">
        <div className="col col-md-12">
          <div className="row">
            <div className="col col-md-6">
              <label> Customer Name: </label>
              <div>{this.props.clientName}</div>
            </div>
            <div className="col col-md-6">
              <label> Booking Date: </label>
              <div>{this.props.startDate}</div>
            </div>
          </div>
          <div className="row">
            <div className="col col-md-6">
              <label> Job Description: </label>
              <div>{this.props.jobDesc}</div>
            </div>
            <div className="col col-md-6">
              <label> Customer Remarks: </label>
              <div>{this.props.description}</div>
            </div>
          </div>
          <div className="row">
            <div className="col col-md-16">
              <label>Address: </label>
              <div>{this.props.deliveryAddres}</div>
            </div>
            <div className="col col-md-16">
              <label>Expert: </label>
              <div>{this.props.supervisor}</div>
            </div>
          </div>
          <div className="row">
            <div className="col col-md-12 button-bar">
              <button className="btn btn-info">Complete Order</button>
              <button className="btn btn-danger" onClick={this.cancelOrder}>Cancel Order</button>
            </div>
          </div>
        </div>
      </div>
    </div>);
  }
}

export default Info;

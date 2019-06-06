import React, { Component } from "react";
import { autobind } from 'core-decorators';

import * as service from "../../../app/services";

@autobind
class Info extends Component {
  state = {
    status: "text-success",
    msg: null
  };

  cancelOrder() {
    service.cancelAdminOrder({ "eid": this.props.id }).then(response => {
      this.props.fetchOrders();
    });
  }
  completeOrder() {
    service.updateAdminOrderStatus({
      bookingId: this.props.id,
      status: "completed"
    }).then(response => {
      this.setState({
        msg: response.data.message,
        status: response.data.error ? "text-danger" : "text-success"
      });
      setTimeout(() => {
        this.props.fetchOrders();
      }, 100);
    });
  }
  render() {
    return (<div className="order-info card">
      <div className="order-title card-title">
        <i className="la la-long-arrow-left" onClick={this.props.onBack} />
        {
          this.props.isEnq ?
          <h4 className="detail-title">
          Enquiry Info {`- #${this.props.orderId || ""}`}</h4>
          :
          <h4 className="detail-title">
          Order Info {`- #${this.props.orderId || ""}`}</h4>
        }
      </div>
      <div className="card-body">
        <div className="col col-md-12">
          <div className="row">
            <div className="col col-md-6">
              <label> Customer Name: </label>
              <div>{this.props.clientName}</div>
            </div>
            <div className="col col-md-6">
              <label> Order Date: </label>
              <div>{this.props.placedOn}</div>
            </div>
          </div>
          <div className="row">
            <div className="col col-md-6">
              <label> Job Description: </label>
              <div>
                <ul>
                {
                  this.props.requirments && this.props.requirments.map((item,index)=>(<li key={index}>{`${item.sub_service_name} - ${item.sub_service_type}`}</li>))
                }</ul>
              </div>
            </div>
            <div className="col col-md-6">
              <label> Customer Remarks: </label>
              <div>{this.props.description || this.props.enquiry_desc}</div>
            </div>
          </div>
          <div className="row">
            <div className="col col-md-16">
              <label>Address: </label>
              <div>{this.props.up ? this.props.up.address : this.props.userProfile.address}</div>
            </div>
            <div className="col col-md-16">
              <label>Expert: </label>
              <div>{this.props.supervisor}</div>
            </div>
          </div>
          <div className="row">
            {
              (this.props.status != "completed" && !this.props.isEnq) &&
              <div className="col col-md-12 button-bar">
                <button className="btn btn-info" onClick={this.completeOrder}>Complete Order</button>
                <button className="btn btn-danger" onClick={this.cancelOrder}>Cancel Order</button>
              </div>
            }
          </div>
        </div>
      </div>
    </div>);
  }
}

export default Info;

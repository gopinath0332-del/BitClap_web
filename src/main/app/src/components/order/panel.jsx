import React, { Component } from "react";



class Panel extends Component {
  render() {
    return (<div className="panel panel-default card">
      <div className="panel-heading">
        <div className="left-menu">
          <div className="item">
            <div className="order-title">Date</div>
            <div>{this.props.placedOn}</div>
          </div>
          <div className="item">
            <div className="order-title">Total</div>
            <div>
              <span>&#8377;</span>{this.props.total}
            </div>
          </div>
          <div className="item">
            <div className="order-title">Order by</div>
            <div>{this.props.clientName}</div>
          </div>
        </div>
        <div className="right-menu">
          <div className="item">
            <div className="order-title">Order # {this.props.orderId}</div>
            <button className="btn btn-link">Order Details</button>
          </div>
        </div>
      </div>
      <div className="panel-body">
        <div className="left-content">
          <div className="item">
            <img src={`./images/${this.props.url}`} className="order-img" />
          </div>
          <div className="item">
            <div>{this.props.description}</div>
            <button className="btn-link btn">Final Quote</button>
            <div>Supervisor Name: {this.props.supervisor}</div>
          </div>
        </div>
        <div className="right-content">
          <div className="item">
            Confirmed Date: {this.props.confirmDate}
          </div>
          <div className="item">
            Start Date: {this.props.startDate}
          </div>

          {
            this.props.status.toLowerCase() === "completed" &&
            <div className="item">
              <button className="btn btn-primary">Write Review</button>
            </div>
          }

        </div>
      </div>
    </div>);
  }
}

export default Panel;

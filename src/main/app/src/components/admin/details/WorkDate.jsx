import React, { Component } from "react";
import { autobind } from 'core-decorators';
import classnames from 'classnames';
import DatePicker from '../../view/datePicker/DatePicker';
import * as service from "../../../app/services";
import moment from "moment";


@autobind
class WorkDate extends Component {
  state = {
    startDate: "",
    actualDate: "",
    completeDate: "",
    orderMsg: "",
    orderStatus: "text-success"
  }

  onDateChage(item, day) {
    this.setState({
      [item]: `${moment(day).format("YYYY-MM-DD")} 00:00:00`
    });
  }
  updateBooking() {
    const payload ={
      "bookingId": this.props.id,
      "workstartdate": this.state.startDate,
      "workcompletiondate": this.state.completeDate,
      "actualcompletiondate": this.state.actualDate,
      "siteAddress": this.siteAddress.value | ""
    };
    service.updateBooking(payload).then(response => {
      this.setState({
        orderMsg: response.data.message,
        orderStatus: response.data.error ? "text-danger" : "text-success"
      });
      this.props.fetchOrders();
    });
  }
  render() {
    return (
      <div className="card work-date">
        <div className="card-title">
          <h4>Work Date</h4>
        </div>
        <div className="card-body col col-md-12">
          <div className="row">
            <div className="col col-md-5">
              <label>Start Date: </label>
              {
                this.props.startDate ?
                  <span>{this.props.startDate}</span> :
                  <DatePicker onChange={this.onDateChage.bind(this, "startDate")} />
              }

            </div>
            <div className="col col-md-5">
              <label>Completion Date: </label>
              <DatePicker onChange={this.onDateChage.bind(this, "completeDate")} />
            </div>
          </div>
          <div className="row">
            <div className="col col-md-5">
              <label>Actual Date: </label>
              <DatePicker onChange={this.onDateChage.bind(this, "actualDate")} />
            </div>
            <div className="col col-md-5">
              <div className="md-form">
                <label>Delay Comments</label>
                <textarea className="md-textarea form-control"
                  rows="3"
                  ref={c => this.delayComments = c} />
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col col-md-12">
              <div className="md-form">
                <label>Site Address</label>
                <textarea className="md-textarea form-control"
                  rows="3"
                  ref={c => this.siteAddress = c} />
              </div>
            </div>
          </div>
          <div className="row">
            <button className="btn btn-info" onClick={this.updateBooking}>Update</button>
            {
              this.state.orderMsg && <span className={this.state.orderStatus}>
                <i className={classnames("la", {
                  "la-check-circle-o": this.state.orderStatus == "text-success",
                  "la-times-circle": this.state.orderStatus != "text-success"
                })} /> {this.state.orderMsg}
              </span>
            }
          </div>
        </div>
      </div>
    );
  }
}

export default WorkDate;

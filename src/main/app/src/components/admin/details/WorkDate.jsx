import React, { Component } from "react";
import { autobind } from 'core-decorators';
import classnames from 'classnames';
import DatePicker from '../../view/datePicker/DatePicker';



class WorkDate extends Component {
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
                  <DatePicker />
              }

            </div>
            <div className="col col-md-5">
              <label>Completion Date: </label>
              <DatePicker />
            </div>
          </div>
          <div className="row">
            <div className="col col-md-5">
              <label>Actual Date: </label>
              <DatePicker />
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
            <button className="btn btn-info">Update</button>
          </div>
        </div>
      </div>
    );
  }
}

export default WorkDate;

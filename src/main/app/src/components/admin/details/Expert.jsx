import React, { Component } from "react";
import { autobind } from 'core-decorators';
import classnames from 'classnames';

import DropDown from '../../view/dropdown/Dropdown';
import * as service from "../../../app/services";

@autobind
class Expert extends Component {
  state = {
    selectedExpert: null,
    experts: [],
    status: "text-success",
    msg: null
  };

  componentDidMount() {
    service.getExperts().then(response => {
      this.setState({
        experts: response.data
      });
    });
  }

  handleExpert(selectedExpert) {
    this.setState({ selectedExpert });
  }

  assignExpert() {
    service.assignExpert({
      "eid": this.props.eid,
      "surveyorId": this.state.selectedExpert.value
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
    return (
      <div className="card assign-expert">
        <div className="card-title">
          <h4>Assign Expert</h4>
        </div>
        <div className="card-body">
          <div className="col col-md-12 container">
            <div className="col col-md-4">
              <DropDown options={this.state.experts.map(val => {
                return {
                  label: val.surveyor_name,
                  value: val.surveyor_id
                };
              })}
                isClearable
                isDisabled={false}
                placeholder="Experts"
                onChange={this.handleExpert}
              />
            </div>
            <button className="btn btn-info" onClick={this.assignExpert}>Re-Assign</button>

            {
              this.state.msg && <span className={this.state.status}>
                <i className={classnames("la", {
                  "la-check-circle-o": this.state.status == "text-success",
                  "la-times-circle": this.state.status != "text-success"
                })} /> {this.state.msg}
              </span>
            }
          </div>

        </div>
      </div>
    )
  }
}

export default Expert;

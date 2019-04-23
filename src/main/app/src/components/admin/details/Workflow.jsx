import React, { Component, Fragment } from "react";
import classnames from 'classnames';
import { autobind } from 'core-decorators';

import DropDown from '../../view/dropdown/Dropdown';

@autobind
class Workflow extends Component {
  constructor(args) {
    super(args);
    this.state = {
      details: this.props.details,
      selectedExpert: null
    };
  }

  assignExpert(selectedExpert) {
    this.setState({ selectedExpert });
  }
  render() {
    return (
      <div className="workflow-info card">
        <div className="card-title">
          <h4 className="detail-title">Order updates</h4>
        </div>
        <div className="card-body">
          <div className="bs-stepper vertical">
            <div className="bs-stepper-header">
              {
                this.props.status === "placed" ?
                  <Fragment>
                    <div className="step active" data-target="#experts">
                      <div className="step-trigger">
                        <div className="bs-stepper-circle">1</div>
                        <div className="bs-stepper-label">Assign Expert</div>
                      </div>
                    </div>
                    <div className="line" />
                    <div className="step active">
                      <div className="step-trigger update">
                        <div className="bs-stepper-circle">+</div>
                        <div className="bs-stepper-label">Update Order</div>
                      </div>
                    </div>
                  </Fragment> :
                  <div>Show workflow</div>
              }
            </div>
            <div class="bs-stepper-content">
              <div id="experts">
                <div className="col col-md-5">
                  <DropDown options={this.props.experts.map(val => {
                    return {
                      label: val.name,
                      value: val.name
                    };
                  })}
                    isClearable
                    isDisabled={false}
                    placeholder="Experts"
                    onChange={this.assignExpert}
                  />
                </div>
                <div className="col col-md-6 md-form">
                  <textarea className="md-textarea form-control" rows="3"/>
                  <label>Comments</label>
                </div>
                <div className="button-bar">
                  <buttob className="btn btn-primary">Update</buttob>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}



export default Workflow;

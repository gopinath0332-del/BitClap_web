import React, { Component, Fragment, useCallback } from "react";
import classnames from 'classnames';
import { autobind } from 'core-decorators';

import DropDown from '../../view/dropdown/Dropdown';
import Dropzone from "./Dropzone";
import * as services from "../../../app/services";
import * as data from "../../../app/data";

@autobind
class Workflow extends Component {
  constructor(args) {
    super(args);
    this.state = {
      details: this.props.details,
      selectedExpert: null,
      status: this.props.status,
      showForm: false,
      showAttachment: false,
      showExpertError: false,
      files: []
    };
  }

  handleExpert(selectedExpert) {
    this.setState({ selectedExpert });
  }

  assignExpert() {
    services.updateOrderDetail({
      id: this.props.id,
      expert: this.state.selectedExpert.value,
      comment: $("#expertComment").val()
    }).then().catch(e => {
      this.fetchOrderDetails();
    });
  }

  fetchOrderDetails() {
    services.getAdminOrderbyId(this.props.id).then().catch(e => {
      this.setState({
        details: data.adminOrderDetail.details,
        status: "in-progress"
      });
    });
  }

  showForm() {
    this.setState({
      showForm: true
    });
  }

  handleAttachment(evt) {
    this.setState({
      showAttachment: evt.target.checked
    });
  }

  onFilesAdded(files) {
    this.setState({ files });
  }

  handleUpdateOrder() {
    const title = $("#updateTitle");
    if (!title.val()) {
      title.addClass("invalid");
      return;
    }
    const payload = new FormData();
    payload.append("title", title.val());
    payload.append("comments", $("#updateComments").val());
    if (this.state.showAttachment && this.dropZone.files.length) {
      payload.append("file", this.dropZone.files[0]);
    }
    if (!this.props.supervisor && this.state.selectedExpert) {
      payload.append("expert", this.state.selectedExpert.value);
    }
    services.updateOrderDetail(payload).then().catch(e => {
      this.setState({
        showForm: false,
        showAttachment: false,
        showExpertError: false,
        files: []
      });
      this.fetchOrderDetails();
    });
  }
  handleTitle() {
    $("#updateTitle").removeClass("invalid");
  }

  render() {
    return (
      <div className="workflow-info">
        <div className="card-title">
          <h4 className="detail-title">Order updates</h4>
        </div>
        <div className="card-body">
          <div className="bs-stepper vertical">
            <div className="bs-stepper-header">
              {
                this.state.status === "placed" ?
                  <Fragment>
                    <div className="step active card" data-target="#experts">
                      <div className="step-trigger">
                        <div className="bs-stepper-circle">1</div>
                        <div className="bs-stepper-label">Assign Expert</div>
                      </div>
                    </div>

                    {/*
                    <div className="line" />
                    <div className="step active">
                      <div className="step-trigger update">
                        <div className="bs-stepper-circle">+</div>
                        <div className="bs-stepper-label">Update Order</div>
                      </div>
                    </div> */}
                  </Fragment> :
                  <Fragment>
                    {/*{
                      this.state.details.map((item, index) => (
                        <Fragment key={index}>
                          <div className={
                            classnames("step", "card", "completed", {
                              "active": item.status != "completed"
                            })
                          } data-target="#experts">
                            <div className="step-trigger">
                              <div className="bs-stepper-circle">{index + 1}</div>
                              <div className="bs-stepper-label">{item.label}</div>
                            </div>
                          </div>
                          <div className="line" />
                        </Fragment>
                      ))
                    }
                    <div className="step active card">
                      <div className="step-trigger update">
                        <div className="bs-stepper-circle">+</div>
                        <div className="bs-stepper-label">Update Order</div>
                      </div>
                    </div>
                  */}
                  </Fragment>
              }
            </div>
            <div className="bs-stepper-content">
              {
                this.state.status === "placed" ?
                  <div id="experts" className="card">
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
                        onChange={this.handleExpert}
                      />
                    </div>
                    <div className="col col-md-6 md-form">
                      <textarea className="md-textarea form-control" rows="3" id="expertComment" />
                      <label>Comments</label>
                    </div>
                    <div className="button-bar">
                      <button className="btn btn-primary" onClick={this.assignExpert}>Assign</button>
                    </div>
                  </div> :
                  <Fragment>
                    <div className="step active card update-card" onClick={this.showForm}>
                      <div className="step-trigger update">
                        <div className="bs-stepper-circle">+</div>
                        <div className="bs-stepper-label">Update Order</div>
                      </div>
                    </div>
                    <div className="divider-line" />
                    {
                      this.state.showForm &&
                      <Fragment>
                        <div className="card update-form">
                          <div className="card-header">
                            <span className="bs-stepper-circle active">{this.state.details.length + 1}</span>
                            Update Order
                      </div>
                          <div className="card-body">
                            <div className="row">
                              <div className="col col-md-6">
                                <div className="md-form">
                                  <input type="text" className="form-control"
                                    onChange={this.handleTitle} id="updateTitle" />
                                  <label>Title</label>
                                </div>
                                <div className="md-form">
                                  <textarea className="md-textarea form-control" rows="3" id="updateComments" />
                                  <label>Comments</label>
                                </div>
                              </div>
                              <div className="col col-md-6">
                                {
                                  !this.props.supervisor &&
                                  <div className="assign-expert">
                                    <label>Assign Supervisor</label>
                                    <DropDown options={this.props.experts.map(val => {
                                      return {
                                        label: val.name,
                                        value: val.name
                                      };
                                    })}
                                      isClearable
                                      isDisabled={false}
                                      placeholder="Experts"
                                      onChange={this.handleExpert}
                                    />
                                  </div>
                                }
                                <div className="md-form">
                                  <input type="checkbox"
                                    onChange={this.handleAttachment}
                                    className="attachment" />
                                  <span>Add Attachment</span>
                                </div>
                                {
                                  this.state.showAttachment &&
                                  <div className="zone-container">
                                    <Dropzone ref={c => this.dropZone = c}
                                      onFilesAdded={this.onFilesAdded} />
                                  </div>
                                }

                              </div>
                            </div>
                            <div className="button-bar">
                              <button className="btn btn-primary" onClick={this.handleUpdateOrder}>Update</button>
                            </div>
                          </div>
                        </div>
                        <div className="divider-line" />
                      </Fragment>
                    }

                    {
                      this.state.details.map((item, index) => (
                        <Fragment key={index}>
                          <div className="card">
                            <div className="card-header">
                              <span className={classnames("bs-stepper-circle", {
                                "completed": item.status == "completed",
                                "active": item.status != "completed"
                              })}>{this.state.details.length - index}</span>
                              {item.label}
                            </div>
                            <div className="card-body">
                              <div className="comments">
                                {item.comments}
                              </div>
                              {
                                item.attachmentLink &&
                                <div>
                                  <button className="btn btn-link"
                                    onClick={() => window.open(item.attachmentLink, "_blank")}>
                                    Download Attachment
                                </button>
                                </div>
                              }
                            </div>
                          </div>
                          {
                            (index + 1) != this.state.details.length &&
                            <div className="divider-line" />
                          }

                        </Fragment>))
                    }
                  </Fragment>
              }
            </div>
          </div>
        </div>
      </div>
    );
  }
}
export default Workflow;

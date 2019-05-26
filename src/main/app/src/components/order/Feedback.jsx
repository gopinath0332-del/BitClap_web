import React, { Component } from "react";
import Rating from "react-star-review";
import { autobind } from 'core-decorators';
import * as service from "../../app/services";


@autobind
class Feedback extends Component {
  state = {
    overall: 0,
    superVisor: 0,
    startTime: 0,
    completedTime: 0,
    quality: 0
  }
  componentDidMount() {
    $(this.modalDom).modal("show");
    $(this.modalDom).on('hidden.bs.modal', () => {
      this.props.onClose();
    });
  }

  onRatingChanged(id, val) {
    this.setState({
      [id]: val
    });
  }

  sendFeeback() {
    if (this.state.overall > 0) {
      const { overall,
        superVisor,
        startTime,
        completedTime,
        quality } = this.state;
      service.sendFeedback({
        orating: overall,
        bookingId: this.props.id,
        wexplanation: superVisor,
        wstarttime: startTime,
        wendtime: completedTime,
        qow: quality,
        id: this.props.id,
        comment: $("#feebackComments").val()
      }).then(response => {
        $(this.modalDom).modal("hide");
        this.props.onClose();
        this.props.refreshOrders();
      }).catch(error => {
        $(this.modalDom).modal("hide");
        this.props.onClose();
        this.props.refreshOrders();
      });
    }
  }
  render() {
    return (
      <div className="feedback-content">
        <div className="modal" role="dialog" ref={c => this.modalDom = c}>
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Review - #{this.props.orderId}</h5>
                <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>
              <div className="modal-body">
                <p className="desc">{this.props.description}</p>
                <div className="item">
                  <label className="col col-md-6 overall">Overall Rating: </label>
                  <Rating rating={this.state.overall}
                    interactive
                    onRatingChanged={(r) => this.onRatingChanged("overall", r)} />
                </div>
                <div className="item">
                  <label className="col col-md-6">Work explained in details: </label>
                  <Rating rating={this.state.superVisor}
                    interactive
                    size={20}
                    onRatingChanged={(r) => this.onRatingChanged("superVisor", r)} />
                </div>
                <div className="item">
                  <label className="col col-md-6">Work Started on time: </label>
                  <Rating rating={this.state.startTime}
                    interactive
                    size={20}
                    onRatingChanged={(r) => this.onRatingChanged("startTime", r)} />
                </div>
                <div className="item">
                  <label className="col col-md-6">Work Completed on time: </label>
                  <Rating rating={this.state.completedTime}
                    interactive
                    size={20}
                    onRatingChanged={(r) => this.onRatingChanged("completedTime", r)} />
                </div>
                <div className="item">
                  <label className="col col-md-6">Quality of the Work: </label>
                  <Rating rating={this.state.quality}
                    interactive
                    size={20}
                    onRatingChanged={(r) => this.onRatingChanged("quality", r)} />
                </div>
                <div className="item md-form">
                  <textarea rows="3" className="form-control md-textarea" id="feebackComments" />
                  <label> Comments </label>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-link" data-dismiss="modal">Close</button>
                <button className="btn btn-info" onClick={this.sendFeeback}>Submit</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Feedback;

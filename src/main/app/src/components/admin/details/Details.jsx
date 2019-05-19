import React, { Component, Fragment } from "react";
import { autobind } from 'core-decorators';
import { PulseLoader } from "react-spinners";


import * as data from "../../../app/data";

import * as services from "../../../app/services";
import "./detail.scss";
import Info from './Info';
import Workflow from './Workflow';
import Expert from './Expert';
import WorkDate from './WorkDate';




@autobind
class Detail extends Component {
  constructor(args) {
    super(args);
    this.state = {
      loader: true,
      order: {},
      experts: []
    };
  }

  componentDidMount() {
    this.fetchOrders();

  }

  fetchExperts(){
    services.getExperts().then(response => {
      const expert = response.data.find(item => this.state.order.surveyorId === item.surveyor_id);
      this.setState({
        experts: response.data,
        order: {
          ...this.state.order,
          supervisor: expert ? expert.surveyor_name : ""
        }
      });
    });
  }

  fetchOrders() {
    if (this.props.isEnq) {
      services.getAdminEnquiryById(this.props.id).then(({ data }) => {
        const { eid, eDate, userProfile } = data;
        this.setState({
          loader: false,
          order: {
            ...data,
            id: eid,
            placedOn: eDate,
            clientName: userProfile.firstname,
            status: "placed",
            deliveryAddres: userProfile.address,
            od: [],
            cancellable: true
          }
        },()=>{
          this.fetchExperts();
        });
      }).catch(error => {
        this.setState({ loader: false, order: {} });
      });
    } else {
      services.getAdminOrderbyId(this.props.id).then(({ data }) => {
        this.setState({
          loader: false,
          order: {
            ...data
          }
        });
      }).catch(error => {
        this.setState({ loader: false, order: {} });
      });
    }
  }

  render() {
    return (
      <div className="order-detail-holder">
        <div className="order-detail-content">
          {
            this.state.loader ?
              <PulseLoader
                sizeUnit={"px"}
                size={15}
                color={'#2bbbad'}
                loading={this.state.loader}
              /> :
              <Fragment>
                <Info {...this.state.order} id={this.props.id}
                  fetchOrders={this.fetchOrders}
                  isEnq={this.props.isEnq}
                  onBack={this.props.onBack} />
                {
                  this.state.order.status != "completed" &&
                  <Fragment>
                    <Expert id={this.props.id}
                      experts={this.state.experts}
                      fetchOrders={this.fetchOrders} />
                    <WorkDate {...this.state.order} id={this.props.id} />
                  </Fragment>
                }

                <Workflow {...this.state.order}
                  experts={this.state.experts}
                  id={this.props.id} />
              </Fragment>
          }

        </div>
      </div>
    );
  }
}

Detail.defaultProps = {
  isEnq: false
};


export default Detail;

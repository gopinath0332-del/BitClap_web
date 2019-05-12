import React, { Component, Fragment } from "react";
import { autobind } from 'core-decorators';
import { PulseLoader } from "react-spinners";


import * as data from "../../../app/data";

import * as services from "../../../app/services";
import "./detail.scss";
import Info from './Info';
import Workflow from './Workflow';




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

    services.getExperts().then(response => {
      this.setState({ experts: response.data });
    });
  }

  fetchOrders() {
    services.getAdminOrderbyId(this.props.id).then(({ data }) => {
      this.setState({ loader: false, order: data });
    }).catch(error => {
      this.setState({ loader: false, order: data.adminOrderDetail });
    });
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
                  onBack={this.props.onBack} />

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


export default Detail;

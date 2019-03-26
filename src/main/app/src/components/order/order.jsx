import React, { Component } from "react";
import classNames from 'classnames';
import { autobind } from "core-decorators";
import { ScaleLoader } from "react-spinners";


import "./order.scss";

import * as services from "../../app/services";
const CONSTANTS = {
  new: "New",
  orders: "All",
  cancelled: "Cancelled"
};

@autobind
class Order extends Component {
  constructor(args) {
    super(args);
    this.state = {
      selectedMenu: CONSTANTS.new,
      loader: true
    };
  }
  componentDidMount(){
    services.getOrders().then(({data})=>{
      this.setState({
        loader: false
      });
    }).catch(e=>{
      this.setState({
        loader: false
      });
    });
  }

  onMenuChange(selectedMenu) {
    this.setState({ selectedMenu });
  }

  render() {
    return (
      <div className="order-component col col-md-12">
        <h4>Your Orders</h4>
        <div className="content">
          {/* <div className="layout"></div> */}
          <div className="col col-md-3">
            <div className="menu-item card">
              <button type="button" className={classNames("list-group-item",
                { "active": this.state.selectedMenu == CONSTANTS.new })}
                onClick={this.onMenuChange.bind(this, CONSTANTS.new)}>
                New Orders
                </button>
              <button type="button" className={classNames("list-group-item",
                { "active": this.state.selectedMenu == CONSTANTS.orders })}
                onClick={this.onMenuChange.bind(this, CONSTANTS.orders)}>
                Orders
                </button>
              <button type="button" className={classNames("list-group-item",
                { "active": this.state.selectedMenu == CONSTANTS.cancelled })}
                onClick={this.onMenuChange.bind(this, CONSTANTS.cancelled)}>
                Cancelled Orders
                </button>
            </div>
          </div>
          <div className="col col-md-9 order-content">
            <ScaleLoader
              sizeUnit={"px"}
              size={150}
              color={'#2bbbad'}
              loading={this.state.loader}
            />
          </div>
        </div>
      </div >
    );
  }
}

export default Order;

import React, { Component, Fragment } from "react";
import classNames from 'classnames';
import { autobind } from "core-decorators";
import { PulseLoader } from "react-spinners";
import { withRouter } from "react-router-dom";
import queryString from "query-string";

import * as data from "../../app/data.js";
import Panel from "./panel";
import OrderDetail from './detail';

import "./order.scss";

import * as services from "../../app/services";
import NoRecord from '../view/norecord/NoRecord';

const CONSTANTS = {
  new: "placed",
  orders: "all",
  cancelled: "cancelled",
  progress: "processing",
  completed: "completed",
  accepted: "accepted"
};

@autobind
class Order extends Component {
  constructor(args) {
    super(args);
    const query = queryString.parse(this.props.location.search);
    this.state = {
      selectedMenu: CONSTANTS.orders,
      loader: true,
      orders: [],
      showNoData: false,
      selectedOrderId: Object.keys(query).length ? parseInt(query.id, 10) : null,
      newCount: 0,
      orderCount: 0,
      cancelCount: 0,
      progressCount: 0,
      completedCount: 0
    };
  }
  componentDidMount() {
    this.fetchOrders();
  }

  UNSAFE_componentWillReceiveProps(nextProps) {
    const query = queryString.parse(nextProps.location.search);
    this.setState({
      selectedOrderId: Object.keys(query).length ? parseInt(query.id, 10) : null
    });
  }

  fetchOrders() {
    this.setState({ loader: true }, () => {
      if (this.props.isAdmin) {
        services.getAdminOrders().then(response => {
          const count = {
            newCount: 0,
            orderCount: response.data.length,
            cancelCount: 0,
            progressCount: 0,
            completedCount: 0
          };
          response.data.map(item => {
            switch (item.status.toLowerCase()) {
              case CONSTANTS.new:
              case CONSTANTS.accepted:
                count.newCount = count.newCount + 1;
                break;
              case CONSTANTS.cancelled:
                count.cancelCount = count.cancelCount + 1;
                break;
              case CONSTANTS.progress:
                count.progressCount = count.progressCount + 1;
                break;
              case CONSTANTS.completed:
                count.completedCount = count.completedCount + 1;
                break;
            }
          });
          this.setState({
            loader: false,
            orders: response.data.map(item=>({
              ...item,
              clientName: `${item.clientName} (${item.clientMobile})`,
              supervisor: `${item.supervisor} (${item.supervisor_phone})`,
              description: item.requirments.map(dt => `${dt["sub_service_name"]} - ${dt["sub_service_type"]}`).join("##"),
            })),
            showNoData: response.data.length === 0,
            ...count
          });
        }).catch(e => {
          this.setState({
            loader: false,
            orders: [],
            showNoData: true
          });
        });
      } else {
        services.getOrders().then((response) => {
          const count = {
            newCount: 0,
            orderCount: response.data.length,
            cancelCount: 0,
            progressCount: 0,
            completedCount: 0
          };
          response.data.map(item => {
            switch (item.status.toLowerCase()) {
              case CONSTANTS.new:
              case "accepted":
                count.newCount = count.newCount + 1;
                break;
              case CONSTANTS.cancelled:
                count.cancelCount = count.cancelCount + 1;
                break;
              case CONSTANTS.progress:
                count.progressCount = count.progressCount + 1;
                break;
              case CONSTANTS.completed:
                count.completedCount = count.completedCount + 1;
                break;
            }
          });
          this.setState({
            loader: false,
            orders: response.data.map(item=>({
              ...item,
              clientName: `${item.clientName} (${item.clientMobile})`,
              supervisor: `${item.supervisor} (${item.supervisor_phone})`,
              description: item.requirments.map(dt => `${dt["sub_service_name"]} - ${dt["sub_service_type"]}`).join("##"),
            })),
            showNoData: response.data.length === 0,
            ...count
          });
        }).catch(e => {
          this.setState({
            loader: false,
            orders: [],
            showNoData: true
          });
        });
      }
    });
  }

  onMenuChange(selectedMenu) {
    this.setState({ selectedMenu });
  }

  onOrderDetail(selectedOrderId) {
    this.props.history.push("/order?id=" + selectedOrderId);
  }

  onBack() {
    this.props.history.push("/orders");
  }

  getOrders() {
    if (this.state.selectedMenu === CONSTANTS.orders) {
      return this.state.orders;
    } else {
      return this.state.orders.filter(item => item.status.toLowerCase() === this.state.selectedMenu);
    }
  }

  render() {
    const orders = this.getOrders();
    return (
      <Fragment>
        {
          this.state.selectedOrderId != null ?
            <OrderDetail orderId={this.state.selectedOrderId} onBack={this.onBack} />
            :
            <div className="order-component col col-md-12">
              <div className="page-header">
                <h2>Your Orders</h2>
              </div>
              <div className="content">
                <div className="col col-md-2">
                  <div className="menu-item card">
                    <button type="button" className={classNames("list-group-item",
                      { "active": this.state.selectedMenu == CONSTANTS.orders })}
                      onClick={this.onMenuChange.bind(this, CONSTANTS.orders)}>
                      All Orders  <span className="badge">{this.state.orders.length}</span>
                    </button>
                    <button type="button" className={classNames("list-group-item",
                      { "active": this.state.selectedMenu == CONSTANTS.accepted })}
                      onClick={this.onMenuChange.bind(this, CONSTANTS.accepted)}>
                      New Orders <span className="badge">{this.state.newCount}</span>
                    </button>
                    <button type="button" className={classNames("list-group-item",
                      { "active": this.state.selectedMenu == CONSTANTS.progress })}
                      onClick={this.onMenuChange.bind(this, CONSTANTS.progress)}>
                      Open Orders <span className="badge">{this.state.progressCount}</span>
                    </button>
                    <button type="button" className={classNames("list-group-item",
                      { "active": this.state.selectedMenu == CONSTANTS.completed })}
                      onClick={this.onMenuChange.bind(this, CONSTANTS.completed)}>
                      Completed <span className="badge">{this.state.completedCount}</span>
                    </button>
                    <button type="button" className={classNames("list-group-item",
                      { "active": this.state.selectedMenu == CONSTANTS.cancelled })}
                      onClick={this.onMenuChange.bind(this, CONSTANTS.cancelled)}>
                      Cancelled <span className="badge">{this.state.cancelCount}</span>
                    </button>
                  </div>
                </div>
                <div className="col col-md-10 order-list">
                  {
                    this.state.loader &&
                    <PulseLoader
                      sizeUnit={"px"}
                      size={15}
                      color={'#2bbbad'}
                      loading={this.state.loader}
                    />
                  }
                  {
                    orders.map(item => (<Panel {...item}
                      isAdmin={this.props.isAdmin}
                      isOrder
                      onOrderDetail={this.onOrderDetail}
                      refreshOrders={this.fetchOrders}
                      updateOrder={this.props.updateOrder}
                      key={item.id} />))
                  }
                  {
                    (!this.state.loader && orders.length === 0) &&
                    <NoRecord />
                  }

                </div>
              </div>
            </div>
        }
      </Fragment>
    );
  }
}

Order.defaultProps = {
  isAdmin: false
};

export default withRouter(Order);

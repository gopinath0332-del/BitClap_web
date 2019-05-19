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
  progress: "processing"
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
      selectedOrderId: Object.keys(query).length ? parseInt(query.id, 10) : null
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
          this.setState({
            loader: false,
            orders: response.data,
            showNoData: response.data.length === 0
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
          this.setState({
            loader: false,
            orders: response.data,
            showNoData: response.data.length === 0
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
      return this.state.orders.filter(item => item.status === this.state.selectedMenu);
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
              <h4>Your Orders</h4>
              <div className="content">
                <div className="col col-md-2">
                  <div className="menu-item card">
                    <button type="button" className={classNames("list-group-item",
                      { "active": this.state.selectedMenu == CONSTANTS.orders })}
                      onClick={this.onMenuChange.bind(this, CONSTANTS.orders)}>
                      All Orders  <span className="badge">4</span>
                    </button>
                    <button type="button" className={classNames("list-group-item",
                      { "active": this.state.selectedMenu == CONSTANTS.new })}
                      onClick={this.onMenuChange.bind(this, CONSTANTS.new)}>
                      New Orders <span className="badge">5</span>
                    </button>
                    <button type="button" className={classNames("list-group-item",
                      { "active": this.state.selectedMenu == CONSTANTS.progress })}
                      onClick={this.onMenuChange.bind(this, CONSTANTS.progress)}>
                      Open Orders
                    </button>
                    <button type="button" className={classNames("list-group-item",
                      { "active": this.state.selectedMenu == CONSTANTS.cancelled })}
                      onClick={this.onMenuChange.bind(this, CONSTANTS.cancelled)}>
                      Cancelled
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

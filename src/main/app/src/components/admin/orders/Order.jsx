import React, { Component, Fragment } from "react";
import queryString from "query-string";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';


import * as services from "../../../app/services";
import Order from "../../order/order";

@autobind
class AdminOrders extends Component {
  constructor(args) {
    super(args);
    const query = queryString.parse(this.props.location.search) || null;
    this.state = {
      loader: true,
      selectedOrderId: Object.keys(query).length ? parseInt(query.id, 10) : null
    };
  }
  componentDidMount() {
    services.getAdminOrders();
  }
  updateOrder(selectedOrderId){
    this.setState({selectedOrderId});
  }
  render() {
    return (
      <Fragment>
        {
          this.state.selectedOrderId != null ?
            <div>Order detail</div> :
            <Order isAdmin
            updateOrder={this.updateOrder} />
        }

      </Fragment>
    );
  }
}

export default withRouter(AdminOrders);

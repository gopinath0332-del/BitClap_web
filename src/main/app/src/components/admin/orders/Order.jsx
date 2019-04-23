import React, { Component, Fragment } from "react";
import queryString from "query-string";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';


import * as services from "../../../app/services";
import Order from "../../order/order";
import Detail from "../details/Details";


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
  updateOrder(selectedOrderId) {
    this.setState({ selectedOrderId });
  }
  onBack() {
    this.setState({ selectedOrderId: null });
  }
  render() {
    return (
      <Fragment>
        {
          this.state.selectedOrderId != null ?
            <Detail id={this.state.selectedOrderId}
              onBack={this.onBack} /> :
            <Order isAdmin
              updateOrder={this.updateOrder} />
        }

      </Fragment>
    );
  }
}

export default withRouter(AdminOrders);

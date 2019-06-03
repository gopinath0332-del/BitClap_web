import React, { Component, Fragment } from "react";
import { connect } from "react-redux";
import { autobind } from 'core-decorators';

import Login from "../login/Login";
import Enquiry from '../../cart/Cart';
import Detail from '../details/Details';

@connect((store) => {
  return {
    ...store.app,
    admin: {
      ...store.admin
    }
  };
})
@autobind
class Cart extends Component {
  state = {
    selectedOrderId: null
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
          this.props.admin.logged ?
            this.state.selectedOrderId ?
              <Detail id={this.state.selectedOrderId}
                isEnq

                onBack={this.onBack} /> :
              <Enquiry isAdmin
                updateOrder={this.updateOrder} /> :
            <Login />
        }
      </Fragment>
    );
  }
}


export default Cart;

import React, { Component, Fragment } from "react";
import { connect } from "react-redux";
import Login from "../login/Login";

import Enquiry from '../../cart/Cart';

@connect((store) => {
  return {
    ...store.app,
    admin: {
      ...store.admin
    }
  };
})
class Cart extends Component {
  render() {
    return (
      <Fragment>
        {
          this.props.admin.logged ?
            <Enquiry isAdmin /> :
            <Login />
        }
      </Fragment>
    );
  }
}


export default Cart;

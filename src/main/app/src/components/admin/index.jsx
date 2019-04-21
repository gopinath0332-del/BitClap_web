import React, { Component, Fragment } from "react";
import { connect } from "react-redux";
import Login from "./login/Login";
import Order from "./orders/Order";


@connect((store) => {
  return {
    ...store.app,
    admin: {
      ...store.admin
    }
  };
})
class Admin extends Component {
  render() {
    return (
      <Fragment>
        {
          this.props.admin.logged ?
            <Order /> :
            <Login />
        }
      </Fragment>
    );
  }
}


export default Admin;

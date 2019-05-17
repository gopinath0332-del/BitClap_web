import React, { Component, Fragment } from "react";
import { connect } from "react-redux";
import Login from "../login/Login";

@connect((store) => {
  return {
    ...store.app,
    admin: {
      ...store.admin
    }
  };
})
class Enquiry extends Component {
  render() {
    return (
      <Fragment>
        {
          this.props.admin.logged ?
            <div> Admin Enquiry page</div>:
            <Login />
        }
      </Fragment>
    );
  }
}


export default Enquiry;

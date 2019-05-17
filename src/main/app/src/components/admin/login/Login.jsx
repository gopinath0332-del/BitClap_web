import React, { Component } from "react";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";
import { withRouter } from "react-router-dom";

import * as service from "../../../app/services";
import * as actions from "../../../app/actions";
import "./login.scss";
import Util from '../../../app/utilities';

@connect((store) => {
  return {
    ...store.app,
  };
})
@autobind
class Login extends Component {
  login() {
    const username = this.username.value;
    const password = this.password.value;
    if (!username) {
      $(this.username).addClass("invalid");
    }

    if (!password) {
      $(this.password).addClass("invalid");
      return;
    }
    service.doAdminLogin({ user_name: username, password }).then(({ data }) => {
      this.props.dispatch(actions.setAdminName(username, data.token));
      this.props.history.push(`/admin`);
      // setTimeout(() => window.location.reload(), 1000);
    });
  }
  render() {
    return (
      <div className="admin-login" style={{ backgroundImage: "url(./images/adminLogin.png)" }}>
        <div className="card shadow login-content">
          <div className="avatar-holder">
            <img src="./images/loginAvatar.png" className="login-avatar" />
          </div>
          <div className="form">
            <div className="md-form">
              <input type="text" ref={c => this.username = c} />
              <label>Username</label>
            </div>
            <div className="md-form">
              <input type="password" ref={c => this.password = c} />
              <label>Password</label>
            </div>
          </div>
          <div className="button-bar">
            <button className="btn btn-primary" onClick={this.login}>Login</button>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(Login);

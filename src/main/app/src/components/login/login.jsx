import React, { Component } from "react"
import "./login.scss";

class Login extends Component {
  render() {
    return (
      <div className="modal fade" id="loginWindow">
        <div className="modal-dialog modal-login">
          <div className="modal-content">
            <div className="modal-header">
              <div className="avatar">
                <img src="./images/avatar.png" alt="Avatar"/>
              </div>
              <h4 className="modal-title">Member Login</h4>
              <button type="button" className="close" data-dismiss="modal">&times;</button>
            </div>
            <div className="modal-body">
              <div className="md-form">
                <input type="text" id="username" className="form-control" />
                <label htmlFor="username">Username</label>
              </div>
            </div>
            {/*<div className="modal-footer">
              <button className="btn btn-primary btn-lg btn-block login-btn">Log In</button>
            </div>
    */}
          </div>
        </div>
      </div>
    );
  }
}

export default Login;

import React, { Component } from "react"


class Login extends Component {
  render() {
    return (
      <div className="modal fade" id="loginWindow">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Login Form</h3>
              <button type="button" className="close" data-dismiss="modal">&times;</button>
            </div>
            <div className="modal-body">
              <div className="md-form">
                <input type="text" id="username" className="form-control" />
                <label htmlFor="username">Username</label>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary btn-block">Log In</button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Login;

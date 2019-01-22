import React, { Component } from "react"
import "./login.scss";
import { autobind } from 'core-decorators';

const LOGIN = "login";
const SIGNUP = "signup";

@autobind
class Login extends Component {
  constructor(args) {
    super(args);
  }
  state = {
    view: LOGIN
  };

  toggleView() {
    this.setState({
      view: this.state.view === LOGIN ? SIGNUP : LOGIN
    });
  }
  render() {
    return (
      <div className="modal fade" id="loginWindow">
        <div className="modal-dialog modal-login">
          <div className="modal-content">
            <div className="modal-header">
              <div className="avatar shadow">
                <img src="./images/avatar.png" alt="Avatar" />
              </div>
              {
                /*this.state.view === LOGIN ?
                  <h4 className="modal-title">Member Login</h4> :
                  <h4 className="modal-title">Signup</h4>
                  */
              }
              <button type="button" className="close close-btn" data-dismiss="modal">&times;</button>
            </div>
            <div className="modal-body">
              {
                this.state.view === LOGIN &&
                <div className="login col-md-12">
                  <div className="login-form col col-md-6">
                    <h4 className="card-title text-center mb-4 login-title">LOGIN</h4>
                    <div className="md-form">
                      <input type="text" id="username" className="form-control" />
                      <label htmlFor="username">Username</label>
                    </div>
                    <div className="md-form">
                      <input id="password" type="password" className="form-control" />
                      <label htmlFor="username">Password</label>
                    </div>
                    <div className="login-holder">
                      <button type="submit" className=" login-btn btn btn-primary btn-rounded btn-block">LOGIN</button>
                    </div>
                  </div>
                  <div className="col-6 text-white signup-text">
                    <div className="h2 mb-3 mt-3">Not a member?</div>
                    <p>Register and get the following benefits.</p>
                    <p>Minim dolor in amet nulla laboris enim dolore.</p>
                    <p><i className="fa fa-check mr-3 text-white" />Lorem Ipsum dolar set.</p>
                    <p><i className="fa fa-check mr-3 text-white" />Lorem Ipsum dolar set.</p>
                    <p className="mb-5"><i className="fa fa-check mr-3 text-white" />Lorem Ipsum dolar set.</p>
                    <button class="btn btn-outline-white register-btn">Register</button>
                  </div>
                </div>
              }
            </div>
            {/*<div className="modal-footer">
              {
                this.state.view === LOGIN &&
                <div className="col-md-12 control sign-up-link" onClick={this.toggleView}>
                  Do not have an account! <a>Sign Up Here</a>
                </div>
              }

            </div> */}
          </div>
        </div>
      </div>
    );
  }
}

export default Login;

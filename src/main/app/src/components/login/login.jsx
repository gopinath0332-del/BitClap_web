import React, { Component } from "react"
import "./login.scss";
import { autobind } from 'core-decorators';
import classnames from 'classnames';

const LOGIN = "login";
const SIGNUP = "signup";

@autobind
class Login extends Component {
  constructor(args) {
    super(args);
  }
  state = {
    view: LOGIN,
    isValidUsername: true,
    isValidPassword: true
  };

  toggleView() {
    this.setState({
      view: this.state.view === LOGIN ? SIGNUP : LOGIN
    });
  }

  onUsername(){
    this.setState({
      isValidUsername: true
    });
  }
  onPassword(){
    this.setState({
      isValidPassword: true
    });
  }

  onLogin() {
    const username = this.username.value;
    const password = this.password.value;

    let obj = {
      isValidUsername: true,
      isValidPassword: true
    };
    if (!username) {
      obj.isValidUsername = false;
    }
    if (!password) {
      obj.isValidPassword = false;
    }
    this.setState({...obj});
  }

  render() {
    return (
      <div className="modal fade" id="loginWindow">
        <div className="modal-dialog modal-login">
          <div className="modal-content">
            <div className="modal-header">
              <div className="avatar shadow">
                <i className="la la-user" />
              </div>
              <button type="button" className="close close-btn" data-dismiss="modal">&times;</button>
            </div>
            <div className="modal-body">
              {
                this.state.view === LOGIN &&
                <div className="login col-md-12">
                  <div className="login-form col col-md-6">
                    <h4 className="card-title text-center mb-4 login-title">LOGIN</h4>
                    <div className="md-form">
                      <input type="text" ref={c => this.username = c} className="form-control" onChange={this.onUsername} />
                      <label>Username</label>
                      {
                        !this.state.isValidUsername &&
                        <span className="error-msg">Invalid username</span>
                      }
                    </div>
                    <div className="md-form">
                      <input type="password" ref={c => this.password = c} className="form-control" onChange={this.onPassword}/>
                      <label>Password</label>
                      {
                        !this.state.isValidPassword &&
                        <span className="error-msg">Invalid password</span>
                      }
                    </div>
                    <div className="login-holder">
                      <button type="submit" className="login-btn btn btn-primary btn-rounded btn-block" onClick={this.onLogin}>LOGIN</button>
                    </div>
                  </div>
                  <div className="col-6 text-white signup-text">
                    <div className="h2 mb-3 mt-3">Not a member?</div>
                    <p>Register and get the following benefits.</p>
                    <p>Minim dolor in amet nulla laboris enim dolore.</p>
                    <p><i className="fa fa-check mr-3 text-white" />Lorem Ipsum dolar set.</p>
                    <p><i className="fa fa-check mr-3 text-white" />Lorem Ipsum dolar set.</p>
                    <p className="mb-5"><i className="fa fa-check mr-3 text-white" />Lorem Ipsum dolar set.</p>
                    <button className="btn btn-outline-white register-btn">Register</button>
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

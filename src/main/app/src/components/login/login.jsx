import React, { Component } from "react"
import "./login.scss";
import { autobind } from 'core-decorators';
import { connect } from "react-redux";
import * as validator from "validator";
import { withRouter } from "react-router-dom";

import * as service from "../../app/services";
import * as actions from "../../app/actions";

import Singup from "./signup";
import Otp from '../view/otp/Otp';
import Util from '../../app/utilities';

const LOGIN = "login";
const SIGNUP = "signup";

@connect((store) => {
  return {
    ...store
  };
})
@autobind
class Login extends Component {
  constructor(args) {
    super(args);
  }

  state = {
    view: LOGIN,
    phone: "",
    usernameError: "",
    passwordError: "",
    loginValidtion: "",
    fetchOtp: false,
    loginMsg: null,
    otp: "",
    isLogin: false
  };

  componentDidMount() {
    $("#loginWindow").on('hidden.bs.modal', () => {
      this.setState({
        view: LOGIN
      });
    });
  }

  componentDidUpdate(){
    if(Util.getUsername() && this.state.view != SIGNUP && !this.state.isLogin){
      this.setState({
        view: SIGNUP
      });
    }
  }

  toggleView() {
    this.setState({
      view: this.state.view === LOGIN ? SIGNUP : LOGIN
    });
  }

  onUsername(evt) {
    this.setState({
      phone: evt.target.value,
      usernameError: "",
      loginValidtion: ""
    });
  }

  onPassword() {
    this.setState({
      passwordError: "",
      loginValidtion: ""
    });
  }

  onLogin() {
    const specialChars = /^[A-Za-z\d\s]+$/;
    const username = this.username.value;
    // const password = this.password.value;

    let obj = {
      usernameError: "",
      passwordError: "",
      loginValidtion: ""
    };
    if (!username) {
      obj.usernameError = "Enter Mobile Number";
    } else if (!validator.isNumeric(username) || username.length > 10 || username.length < 10) {
      obj.usernameError = "Invalid Mobile Number";
    }
    // if (!username) {
    //   obj.usernameError = "Enter Mobile Number";
    // } else if (username.length < 3 || username.length > 40) {
    //   obj.usernameError = "Username length should be 3 - 40 characters";
    // } else if (!specialChars.test(username)) {
    //   obj.usernameError = "Special characters not allowed in Username";
    // }

    // if (!password) {
    //   obj.passwordError = "Enter Password";
    // } else if (password.length < 3 || password.length > 40) {
    //   obj.passwordError = "Password length should be 5 - 30 characters";
    // }
    this.setState({ ...obj, fetchOtp: true });

    if (obj.usernameError.length > 0 || obj.passwordError.length > 0 || !this.state.otp) {
      return false;
    }
    service.doLogin({ mobile: username, otp: this.state.otp }).then(({ data }) => {
      const redirectUrl = $("#loginWindow").attr("redirect");
      this.props.dispatch(actions.setLoginName({
        name: username,
        q: data.token,
        phone: username,
        ecount: data.ecount
      }));
      data.userProfile && this.props.dispatch(actions.setUserDetails(data.userProfile));
      $("#loginWindow").modal("hide");
      this.setState({ loginMsg: "Login Success!", isLogin: true });
      if (redirectUrl) {
        $("#loginWindow").removeAttr("redirect");
        this.props.history.push(redirectUrl);
      }
      setTimeout(() => {
        window.location.reload();
      }, 100);
    }).catch(e => {
      this.setState({
        loginValidtion: "Server Error. Please Try Again!"
      });
    });
  }
  onOtpChange(otp) {
    this.setState({ otp });
  }

  render() {
    return (
      <div className="modal fade" id="loginWindow">
        <div className="modal-dialog modal-login">
          <div className="modal-content">
            <div className="modal-header">
              {
                this.state.view === LOGIN &&
                <div className="avatar shadow">
                  <i className="la la-user" />
                </div>
              }
              {
                this.state.view === SIGNUP &&
                <h3>Register</h3>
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
                      <input type="text" ref={c => this.username = c}
                        className="form-control"
                        onChange={this.onUsername} />
                      <label>Mobile No.</label>
                      {
                        this.state.usernameError.length > 0 &&
                        <span className="error-msg">{this.state.usernameError}</span>
                      }
                    </div>
                    {/* <div className="md-form">
                      <input type="password" ref={c => this.password = c}
                        className="form-control"
                        onChange={this.onPassword} />
                      <label>Password / OTP</label>
                      <button className="btn btn-link otp-btn">
                        Click to get One Time Password (OTP)
                        </button>
                      {
                        this.state.passwordError.length > 0 &&
                        <div className="error-msg">{this.state.passwordError}</div>
                      }
                    </div> */}
                    <div className="otp-row">
                      <label>OTP</label>
                      <Otp phone={this.state.phone}
                        numInputs={5}
                        fetchOtp={this.state.fetchOtp}
                        onChange={this.onOtpChange} />
                    </div>
                    <div className="login-holder">
                      <button type="submit"
                        className="login-btn btn btn-info waves-effect waves-light col-md-4"
                        disabled={!this.state.otp}
                        onClick={this.onLogin}>
                        Login
                      </button>
                      {
                        this.state.loginMsg &&
                        <span className="login-msg text-success">{this.state.loginMsg}</span>
                      }
                      {
                        this.state.loginValidtion.length !== 0 &&
                        <span className="error-msg login-message">{this.state.loginValidtion}</span>
                      }
                    </div>
                  </div>
                  <div className="col-6 text-white signup-text">
                    <div className="h2 mb-3 mt-3">Not a member?</div>
                    <p>Register and get the following benefits.</p>
                    <p>Minim dolor in amet nulla laboris enim dolore.</p>
                    <p><i className="fa fa-check mr-3 text-white" />Lorem Ipsum dolar set.</p>
                    <p><i className="fa fa-check mr-3 text-white" />Lorem Ipsum dolar set.</p>
                    <p className="mb-5"><i className="fa fa-check mr-3 text-white" />Lorem Ipsum dolar set.</p>
                    <button className="btn btn-outline-white register-btn" onClick={this.toggleView}>Register</button>
                  </div>
                </div>
              }
              {
                this.state.view == SIGNUP &&
                <Singup />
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

export default withRouter(Login);

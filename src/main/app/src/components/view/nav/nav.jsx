import React, {Component} from "react";
import {withRouter} from "react-router-dom";
import {autobind} from 'core-decorators';
import "./nav.scss";

import Login from "../../login/login";

@autobind
class Navigation extends Component {
  onHome() {
    this.props.history.push("/");
  }

  redirectServices() {
    this.props.history.push("/about");
  }

  redirectUser() {
    this.props.history.push("/users");
  }

  render() {
    return (
      <nav className="navbar fixed-top navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand" onClick={this.onHome}>Bitclap</a>
          <button className="navbar-toggler navbar-toggler-right" type="button" data-toggle="collapse"
                  data-target="#navbarResponsive" aria-controls="navbarResponsive" aria-expanded="false"
                  aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"/>
          </button>
          <div className="collapse navbar-collapse" id="navbarResponsive">
            <ul className="navbar-nav ml-auto">
              <li className="nav-item">
                <a className="nav-link" onClick={this.onHome}>Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" onClick={this.redirectServices}>Services</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" data-toggle="modal" data-target="#loginWindow">Login/Signup</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" onClick={this.redirectUser}>Help</a>
              </li>
            </ul>
          </div>
          <Login/>
        </div>
      </nav>
    );
  }
}

export default withRouter(Navigation);

import React, { Component, Fragment } from "react";
import { withRouter } from "react-router-dom";
import { connect } from "react-redux";
import { autobind } from 'core-decorators';
import "./nav.scss";

import * as actions from "../../../app/actions";
import Login from "../../login/login";
import Util from "../../../app/utilities";
import DropDown from '../dropdown/Dropdown';

@connect((store) => {
  return {
    ...store.app,
    admin: {
      ...store.admin
    }
  };
})
@autobind
class Navigation extends Component {
  constructor(args) {
    super(args);
    this.state = {
      isAdmin: this.props.location.pathname === "/login" || Util.getAdminLogin() != null,
      location: [{
        label: "Chennai",
        value: "Chennai"
      }, {
        label: "Coimbatore",
        value: "Coimbatore"
      }]
    };
  }

  componentDidMount() {
    $("#loginWindow").on('hidden.bs.modal', () => {
      this.props.dispatch(actions.hideLogin());
    });
    Util.getPhone() && this.props.dispatch(actions.fetchUserByPhone(Util.getPhone()));
  }

  UNSAFE_componentWillReceiveProps(nextProps) {
    nextProps.showLogin && this.openLoginModal();
  }

  onHome() {
    !this.state.isAdmin && this.props.history.push("/");
  }

  redirectServices() {
    this.props.history.push("/about");
  }

  redirectOrder() {
    this.props.history.push("/order");
  }
  redirectCart() {
    this.props.history.push("/cart");
  }

  openHelp(){
    this.props.history.push("/help");
  }

  openLoginModal() {
    $("#loginWindow").modal("show");
  }
  openOrders() {
    if (this.props.username) {
      this.redirectOrder();
    } else {
      $("#loginWindow").modal("show").attr("redirect", "/order");
    }
  }

  onEdit() {
    this.openLoginModal();
  }

  logout() {
    this.props.dispatch(actions.clearLogin());
    this.props.history.push("/");
    setTimeout(() => window.location.reload(), 10);
  }

  adminLogOut() {
    this.props.dispatch(actions.clearLogin());
    this.props.history.push("/login");
    setTimeout(() => window.location.reload(), 10);
  }

  redirectAdminCart() {
    this.props.history.push("/admin-cart");
  }

  redirectAdminOrders() {
    this.props.history.push("/admin");
  }

  render() {
    return (
      <nav className="navbar fixed-top navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand" onClick={this.onHome}>Bitclap</a>
          <button className="navbar-toggler navbar-toggler-right" type="button" data-toggle="collapse"
            data-target="#navbarResponsive" aria-controls="navbarResponsive" aria-expanded="false"
            aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navbarResponsive">
            <ul className="navbar-nav ml-auto">
              {
                !this.state.isAdmin ?
                  <Fragment>
                    <li className="nav-link location-link">
                      <DropDown options={this.state.location}
                        isSearchable={false}
                        isClearable={false}
                        isDisabled={false}
                        placeholder="Location.."
                        defaultValue={this.state.location[0]} />
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" onClick={this.onHome}>Home</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link cart-link" onClick={this.redirectCart}>
                        <label>Enquiry</label>
                        <span>{Util.getEnquiryCount()}</span>
                        <i className="fa fa-shopping-cart cart-icon" />
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" data-toggle="modal"
                        onClick={this.openOrders}>Orders</a>
                    </li>
                    {
                      this.props.username ?
                        <li className="nav-item dropdown">
                          <a className="nav-link dropdown-toggle" href="#" id="navBarUsernameOptions" data-toggle="dropdown"
                            aria-haspopup="true" aria-expanded="false">
                            {this.props.username}
                          </a>
                          <div className="dropdown-menu dropdown-menu-right" aria-labelledby="navBarUsernameOptions">
                            <a className="dropdown-item" onClick={this.onEdit}>Edit Profile</a>
                            <a className="dropdown-item" onClick={this.logout}>Log Out</a>
                          </div>

                        </li> :
                        <li className="nav-item">
                          <a className="nav-link" data-toggle="modal"
                            onClick={this.openLoginModal}>Login/Signup</a>
                        </li>
                    }
                    <li className="nav-item">
                      <a className="nav-link"
                        data-toggle="modal" onClick={this.openHelp}>Help</a>
                    </li>
                  </Fragment> :
                  <Fragment>
                    {
                      this.props.admin.logged &&
                      <Fragment>
                        <li className="nav-item">
                          <a className="nav-link" onClick={this.redirectAdminCart}>
                            Enquiries
                          </a>
                        </li>
                        <li className="nav-item">
                          <a className="nav-link" onClick={this.redirectAdminOrders}>
                            Orders
                          </a>
                        </li>
                        <li className="nav-item">
                          <span className="nav-link">
                            {this.props.admin.logged}
                          </span>
                        </li>
                        <li className="nav-item">
                          <a className="nav-link" onClick={this.adminLogOut}>
                            Logout
                          </a>
                        </li>
                      </Fragment>
                    }
                  </Fragment>
              }
            </ul>
          </div>
          <Login />
        </div>
      </nav>
    );
  }
}

export default withRouter(Navigation);

import React, { Component, Fragment } from "react";
import { autobind } from 'core-decorators';
import * as validator from "validator";
import { PulseLoader } from "react-spinners";
import { connect } from "react-redux";
import classNames from 'classnames';


import "./cart.scss";
import Util from '../../app/utilities';
import * as service from "../../app/services";
import Panel from "../order/panel";
import Otp from "../view/otp/Otp";

import * as actions from "../../app/actions";
import NoRecord from '../view/norecord/NoRecord';


const CONSTANTS = {
  new: "placed",
  orders: "all",
  cancelled: "cancelled",
  progress: "processing",
  completed: "completed"
};

@connect((store) => {
  return {
    service: { ...store.currentService },
    app: { ...store.app },
    userProfile: store.userProfile
  };
})
@autobind
class Enquiry extends Component {
  constructor(args) {
    super(args);

    this.state = {
      loader: false,
      queries: [],
      fetchOtp: false,
      showOtp: false,
      showNoRecord: false,
      cancelCount: 0,
      newCount: 0,
      phone: "",
      selectedMenu: CONSTANTS.orders
    };
  }
  componentDidMount() {
    (Util.getUsername() || this.props.isAdmin) && this.fetchQuery();
  }
  onQuery() {
    const value = this.phone.value;
    if (!value) {
      $(this.phone).addClass("invalid");
      return;
    } else if (!validator.isNumeric(value) || value.length > 10 || value.length < 10) {
      $(this.phone).addClass("invalid");
      return;
    }
    this.setState({ showOtp: true, fetchOtp: true });

    this.state.otp && this.props.dispatch(actions.doUserLogin({ mobile: value, otp: this.state.otp }, true));
  }
  fetchQuery() {
    const count = {
      cancelCount: 0,
      newCount: 0
    };
    this.setState({ loader: true });
    if (this.props.isAdmin) {
      service.getAdminEnquiries().then(response => {
        response.data.map(item => {
          switch (item.status) {
            case "placed":
            case "processing":
              count.newCount = count.newCount + 1;
              break;
            case "cancelled":
              count.cancelCount = count.cancelCount + 1;
              break;
          }
        });
        this.setState({
          loader: false,
          cancelCount: count.cancelCount,
          newCount: count.newCount,
          queries: response.data.map(item => ({
            ...item,
            id: item.eid,
            placedOn: item.eDate,
            clientName: `${item.userProfile.firstname} (${item.userProfile.phone_mobile})`,
            url: `${item.service.sname.toLowerCase()}_700_400.jpg`,
            description: item.requirments.map(dt => `${dt["sub_service_name"]} - ${dt["sub_service_type"]}`).join("##"),
            confirmDate: item.confirmDate,
            startDate: item.eDate,
            surveyorName: item.surveyorName ? `${item.surveyorName} (${item.surveyorPhone})` : ""
          })),
          showNoRecord: response.data.length === 0,
          ...count
        });
      }).catch(e => {
        this.setState({
          loader: false,
          queries: [],
          showNoRecord: true
        });
      });
    } else {
      service.getEnquiries().then(response => {
        response.data.map(item => {
          switch (item.status) {
            case "placed":
            case "processing":
              count.newCount = count.newCount + 1;
              break;
            case "cancelled":
              count.cancelCount = count.cancelCount + 1;
              break;
          }
        });
        this.setState({
          loader: false,
          cancelCount: count.cancelCount,
          newCount: count.newCount,
          queries: response.data.map(item => ({
            ...item,
            id: item.eid,
            placedOn: item.eDate,
            clientName: `${item.userProfile.firstname} (${item.userProfile.phone_mobile})`,
            url: `${item.service.sname.toLowerCase()}_700_400.jpg`,
            description: item.requirments.map(dt => `${dt["sub_service_name"]} - ${dt["sub_service_type"]}`).join("##"),
            confirmDate: item.eDate,
            startDate: item.eDate,
            surveyorName: item.surveyorName ? `${item.surveyorName} (${item.surveyorPhone})` : ""
          })),
          showNoRecord: response.data.length === 0
        });
      }).catch(e => {
        this.setState({
          loader: false,
          queries: [],
          showNoRecord: true
        });
      });
    }
  }
  phoneChange() {
    $(this.phone).removeClass("invalid");
    this.setState({ phone: $(this.phone).val() })
  }
  onOtpChange(otp) {
    this.setState({ otp });
  }

  onMenuChange(selectedMenu) {
    this.setState({ selectedMenu });
  }

  getQueries() {
    if (this.state.selectedMenu === CONSTANTS.orders) {
      return this.state.queries;
    } else  {
      return this.state.queries.filter(item => item.status.toLowerCase() === this.state.selectedMenu);
    }
  }
  render() {
    const queries = this.getQueries();
    return (<div className="cart col col-md-12">
      <div className="page-header">
        {
          this.props.isAdmin ? <h2>Enquiries</h2> : <h2>Your Enquires</h2>
        }
      </div>
      {
        (this.state.queries.length === 0 && !Util.getUsername() && !this.props.isAdmin) &&
        <div className="card phone-content">
          <p>To know about your queries , please enter your mobile number</p>
          <div className="col col-md-3">
            <div className="md-form">
              <input type="text"
                ref={c => this.phone = c}
                onChange={this.phoneChange}
                className="form-control" />
              <label>Mobile Number</label>
            </div>
          </div>
          {
            <div className="col col-md-3 otp-row">
              <label>OTP: </label>
              <Otp phone={this.state.phone}
                fetchOtp={this.state.fetchOtp}
                onChange={this.onOtpChange} />
            </div>
          }

          <div className="col col-md-3">
            <button className="btn btn-primary"
              disabled={!this.state.otp}
              onClick={this.onQuery}>
              Login
            </button>
          </div>
        </div>
      }

      {
        this.state.loader && <div className="card loader-card">
          <PulseLoader
            sizeUnit={"px"}
            size={15}
            color={'#2bbbad'}
            loading={this.state.loader}
          />
        </div>
      }
      {
        (!this.state.loader && (Util.getUsername() || Util.getAdminLogin())) &&
        <div className="content">
          <div className="col col-md-2">
            <div className="menu-item card">
              <button type="button" className={classNames("list-group-item",
                { "active": this.state.selectedMenu == CONSTANTS.orders })}
                onClick={this.onMenuChange.bind(this, CONSTANTS.orders)}>
                All <span className="badge">{this.state.queries.length}</span>
              </button>
              <button type="button" className={classNames("list-group-item",
                { "active": this.state.selectedMenu == CONSTANTS.new })}
                onClick={this.onMenuChange.bind(this, CONSTANTS.new)}>
                New <span className="badge">{this.state.newCount}</span>
              </button>
              <button type="button" className={classNames("list-group-item",
                { "active": this.state.selectedMenu == CONSTANTS.cancelled })}
                onClick={this.onMenuChange.bind(this, CONSTANTS.cancelled)}>
                Cancelled  <span className="badge">{this.state.cancelCount}</span>
              </button>
            </div>
          </div>
          <div className="col col-md-10">
            {
              queries.map((item, index) => (<Panel {...item}
                onOrderDetail={this.onOrderDetail}
                refreshOrders={this.fetchQuery}
                isAdmin={this.props.isAdmin}
                updateOrder={this.props.updateOrder}
                key={index} />))
            }
            {
              (!this.state.loader && queries.length === 0 && Util.getUsername()) &&
              <NoRecord />
            }

          </div>
        </div>
      }
    </div>);
  }
}

Enquiry.defaultProps = {
  isAdmin: false
};

export default Enquiry

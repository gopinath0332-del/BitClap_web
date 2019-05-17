import React, { Component, Fragment } from "react";
import { autobind } from 'core-decorators';
import * as validator from "validator";
import { PulseLoader } from "react-spinners";
import { connect } from "react-redux";


import "./cart.scss";
import Util from '../../app/utilities';
import * as service from "../../app/services";
import Panel from "../order/panel";
import Otp from "../view/otp/Otp";


import * as actions from "../../app/actions";
import NoRecord from '../view/norecord/NoRecord';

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
      showNoRecord: false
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

    // this.state.otp && this.fetchQuery(value);

  }
  fetchQuery() {
    this.setState({ loader: true });
    /* service.getquery(num).then(({ data }) => {
      this.setState({ loader: false });
    }).catch(error => {
      this.setState({ loader: false });
    }); */

    if (this.props.isAdmin) {
      service.getAdminEnquiries().then(response => {
        this.setState({
          loader: false,
          queries: response.data.map(item => ({
            ...item,
            id: item.eid,
            placedOn: item.eDate,
            clientName: item.userProfile.firstname,
            status: "placed",
            url: `${item.service.sname.toLowerCase()}_700_400.jpg`,
            description: item.requirments.map(dt => `${dt["sub_service_name"]} - ${dt["sub_service_type"]}`).join("##"),
            confirmDate: item.eDate,
            startDate: item.eDate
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
    } else {


      service.getEnquiries().then(response => {
        this.setState({
          loader: false,
          queries: response.data.map(item => ({
            ...item,
            id: item.eid,
            placedOn: item.eDate,
            clientName: item.userProfile.firstname,
            status: "placed",
            url: `${item.service.sname.toLowerCase()}_700_400.jpg`,
            description: item.requirments.map(dt => `${dt["sub_service_name"]} - ${dt["sub_service_type"]}`).join("##"),
            confirmDate: item.eDate,
            startDate: item.eDate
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
  }
  onOtpChange(otp) {
    this.setState({ otp });
  }
  render() {
    return (<div className="cart col col-md-12">
      {
        this.props.isAdmin ? <h4>Enquiries</h4> : <h4>Your Enquires</h4>
      }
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
            this.state.showOtp &&
            <div className="col col-md-3 otp-row">
              <label>OTP: </label>
              <Otp phone={this.phone.value}
                showMsg={false}
                fetchOtp={this.state.fetchOtp}
                onChange={this.onOtpChange} />
            </div>
          }

          <div className="col col-md-3">
            <button className="btn btn-primary" onClick={this.onQuery}>
              {
                this.state.otp ? "Login" : "OTP"
              }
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
      <Fragment>
        {
          this.state.queries.map((item, index) => (<Panel {...item}
            onOrderDetail={this.onOrderDetail}
            refreshOrders={this.fetchQuery}
            isAdmin={this.props.isAdmin}
            updateOrder={this.props.updateOrder}
            key={index} />))
        }
        {
          this.state.showNoRecord &&
          <NoRecord />
        }
      </Fragment>

    </div>);
  }
}

Enquiry.defaultProps = {
  isAdmin: false
};

export default Enquiry

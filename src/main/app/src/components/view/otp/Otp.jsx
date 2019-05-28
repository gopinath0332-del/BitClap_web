import React, { Component, Fragment } from "react";
import OtpInput from 'react-otp-input';
import { autobind } from 'core-decorators';
import * as validator from "validator";

import * as service from "../../../app/services";
import "./opt.scss";

@autobind
class OTP extends Component {
  state = {
    isFetched: false,
    showMsg: false
  }

  // componentDidMount() {
  //   (this.props.phone && this.isValidPhone()) && this.getOtp();
  // }

  // UNSAFE_componentWillReceiveProps(nextProps) {
  //   (nextProps.phone && this.isValidPhone(nextProps.phone)) && this.getOtp(nextProps.phone, nextProps.fetchOtp);
  // }

  isValidPhone(phone = this.props.phone) {
    return (validator.isNumeric(phone) && phone.length === 10);
  }

  getOtp(phone = this.props.phone, fetchOtp = this.props.fetchOtp) {
    (fetchOtp && !this.state.isFetched) &&
      service.generateOtp(phone).then(response => {
        this.setState({ isFetched: true });
      }).catch(e => {
        this.setState({ isFetched: true });
      });
  }
  fetchOtp() {
    if (!this.props.phone) {
      return;
    }
    this.setState({ showMsg: false });
    service.generateOtp(this.props.phone).then(response => {
      this.setState({ isFetched: true, showMsg: true });
    }).catch(e => {
      this.setState({ isFetched: true, showMsg: false });
    });
  }
  onChange(otp) {
    (this.props.onChange && otp.length == this.props.numInputs) && this.props.onChange(otp);
  }
  render() {
    return (
      <div className="otp-component">
        <div className="otp">
          <OtpInput
            onChange={this.onChange}
            numInputs={this.props.numInputs}
            containerStyle={{ display: "inline-flex" }}
            inputStyle={{ width: "2rem", height: "2rem" }}
            separator={<span>-</span>}
          />
          <button className="btn btn-primary otp-btn" onClick={this.fetchOtp}>Get OTP</button>
        </div>
        {
          this.state.showMsg &&
          <div className="otp-msg">OTP sent to {this.props.phone}</div>
        }
      </div>
    );
  }
}

OTP.defaultProps = {
  numInputs: 5,
  fetchOtp: true,
  phone: null
};

export default OTP;

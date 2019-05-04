import React, { Component } from "react";
import OtpInput from 'react-otp-input';
import { autobind } from 'core-decorators';
import * as validator from "validator";

import * as service from "../../../app/services";
import "./opt.scss";

@autobind
class OTP extends Component {
  state = {
    isFetched: false,
    showMsg: this.props.showMsg
  }

  componentDidMount() {
    (this.props.phone && this.isValidPhone()) && this.getOtp();
  }

  UNSAFE_componentWillReceiveProps(nextProps) {
    (nextProps.phone && this.isValidPhone(nextProps.phone)) && this.getOtp(nextProps.phone, nextProps.fetchOtp);
  }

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
  onChange(otp) {
    (this.props.onChange && otp.length == this.props.numInputs) && this.props.onChange(otp);
  }
  render() {
    return (
      <div className="otp">
        {
          this.props.showMsg &&
          <span className="otp-msg">OTP sent to {this.props.phone}</span>
        }
        <OtpInput
          onChange={this.onChange}
          numInputs={this.props.numInputs}
          containerStyle={{ display: "inline-flex" }}
          inputStyle={{ width: "2rem", height: "2rem" }}
          separator={<span>-</span>}
        />
        {/* <button className="btn btn-link" onClick={this.getOtp}>Get OTP</button> */}
      </div>
    );
  }
}

OTP.defaultProps = {
  numInputs: 4,
  fetchOtp: true,
  showMsg: true,
  phone: null
};

export default OTP;

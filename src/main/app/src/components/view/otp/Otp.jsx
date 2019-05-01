import React, { Component } from "react";
import OtpInput from 'react-otp-input';
import { autobind } from 'core-decorators';
import * as service from "../../../app/services";


import "./opt.scss";

@autobind
class OTP extends Component {
  state = {
    showCount: false,
    showMsg: false
  }
  componentDidMount(){
    this.getOtp();
  }
  getOtp() {
    this.setState({showMsg: true});
    service.generateOtp(this.props.phone).then(response => {
      this.setState({ showCount: true });
    }).catch(e => {
      this.setState({ showCount: true });
    });
  }
  onChange(otp){
    (this.props.onChange && otp.length == this.props.numInputs) && this.props.onChange(otp);
  }
  render() {
    return (
      <div className="otp">
      {
        this.state.showMsg &&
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
  phone: null
};

export default OTP;

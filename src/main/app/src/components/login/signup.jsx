import React, { Component } from "react";
import { Form } from "react-bootstrap";
import { autobind } from 'core-decorators';
import * as validator from "validator";
import { connect } from "react-redux";

import * as services from "../../app/services";
import * as actions from "../../app/actions";

import Otp from '../view/otp/Otp';

@connect((store) => {
  return {
    ...store
  };
})
@autobind
class SignUp extends Component {
  constructor(args) {
    super(args);
    this.state = {
      msg: null,
      status: null,
      fetchOtp: false,
      otp: ""
    };
  }

  onChangeForm(evt) {
    $(evt.target).removeClass("invalid");
    this.setState({
      [evt.target.id]: evt.target.value
    });
  }

  onOtpChange(otp) {
    this.setState({ otp });
  }
  submit() {
    if(!this.state.otp){
      this.setState({
        fetchOtp: true
      });
      return;
    }

    const errors = {};
    if (!this.state.fname) {
      $("#fname").addClass("invalid");
      errors["fname"] = "Required";
    }

    if (!this.state.phone) {
      $("#phone").addClass("invalid");
      errors["phone"] = "Required";
    } else if (!validator.isNumeric(this.state.phone) || this.state.phone.length > 10 || this.state.phone.length < 10) {
      $("#phone").addClass("invalid");
      errors["phone"] = "Invalid Phone number";
    }


    if (Object.keys(errors).length) {
      return;
    }

    services.doSignup({
      firstname: this.state.fname,
      lastname: this.state.lname,
      password: this.state.cPassword,
      email: this.state.email,
      address: this.state.address,
      phone_mobile: this.state.phone,
      pincode: this.state.pin,
      isactive: true
    }).then(response => {
      const { message } = response.data;
      this.setState({ msg: message, status: "text-success" });
      this.props.dispatch(actions.doUserLogin({mobile: this.state.phone, otp: this.state.otp}, true));
    }).catch(response => {
      const { message } = response.data;
      this.setState({ msg: message, status: "text-danger" });
    });
  }

  render() {
    return (
      <div className="sign-up">
        <div className="row">
          <div className="col-md-6">
            <div className="md-form">
              <input type="text" className="form-control" onChange={this.onChangeForm}
                id="fname" />
              <label>First Name*</label>
            </div>
          </div>
          <div className="col-md-6">
            <div className="md-form">
              <input type="text" className="form-control" onChange={this.onChangeForm} id="lname" />
              <label>Last Name</label>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6">
            <div className="md-form">
              <input type="text" className="form-control" onChange={this.onChangeForm} id="phone" />
              <label>Phone Number*</label>
            </div>
          </div>
          <div className="col-md-6 otp-col">
            <label>OTP</label>
            <Otp phone={this.state.phone}
              numInputs={5}
              showMsg={false}
              fetchOtp={this.state.fetchOtp}
              onChange={this.onOtpChange} />
          </div>
        </div>
        <div className="row">
          <div className="col col-md 12">
            <div className="md-form">
              <input type="email" className="form-control" onChange={this.onChangeForm} id="email" />
              <label>Email</label>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col col-md-12">
            <Form.Group controlId="signupForm.textArea">
              <Form.Label>Address</Form.Label>
              <Form.Control as="textarea" rows="2" resize={false} onChange={this.onChangeForm} id="address" />
            </Form.Group>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6">
            <div className="md-form">
              <input type="text" className="form-control" onChange={this.onChangeForm} id="pin" />
              <label>Pincode</label>
            </div>
          </div>
        </div>
        <div className="button-bar">
          {
            this.state.msg &&
            <span className={this.state.status}>{this.state.msg}</span>
          }
          <button className="btn btn-link" data-dismiss="modal">Cancel</button>
          <button className="btn btn-success" onClick={this.submit}>
            {
              this.state.otp ? "Submit" : "OTP"
            }</button>
        </div>
      </div>
    );
  }
}


export default SignUp;

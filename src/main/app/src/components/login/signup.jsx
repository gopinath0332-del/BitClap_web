import React, { Component } from "react";
import { Form } from "react-bootstrap";
import { autobind } from 'core-decorators';
import * as validator from "validator";

import * as services from "../../app/services";


@autobind
class SignUp extends Component {
  constructor(args) {
    super(args);
    this.state = {};
  }

  onChangeForm(evt) {
    $(evt.target).removeClass("invalid");
    this.setState({
      [evt.target.id]: evt.target.value
    });
  }
  submit() {
    const errors = {};
    if (!this.state.fname) {
      $("#fname").addClass("invalid");
      errors["fname"] = "Required";
    }

    if (!this.state.phone) {
      $("#phone").addClass("invalid");
      errors["phone"] = "Required";
    }else if (!validator.isNumeric(this.state.phone) || this.state.phone.length > 10 || this.state.phone.length < 10) {
      $("#phone").addClass("invalid");
      errors["phone"] = "Invalid Phone number";
    }


    if (Object.keys(errors).length) {
      return;
    }

    services.doSignup({
      fName: this.state.fname,
      lName: this.state.lname,
      password: this.state.password,
      cPassword: this.state.cPassword,
      email: this.state.email,
      address: this.state.address,
      phone: this.state.phone,
      pin: this.state.pin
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
              <input type="password" className="form-control" onChange={this.onChangeForm} id="password" />
              <label>Password</label>
            </div>
          </div>
          <div className="col-md-6">
            <div className="md-form">
              <input type="password" className="form-control" onChange={this.onChangeForm} id="cPassword" />
              <label>Confirm Password</label>
            </div>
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
              <input type="text" className="form-control" onChange={this.onChangeForm} id="phone" />
              <label>Phone Number*</label>
            </div>
          </div>
          <div className="col-md-6">
            <div className="md-form">
              <input type="text" className="form-control" onChange={this.onChangeForm} id="pin" />
              <label>Pincode</label>
            </div>
          </div>
        </div>
        <div className="button-bar">
          <button className="btn btn-link" data-dismiss="modal">Cancel</button>
          <button className="btn btn-success" onClick={this.submit}>Submit</button>
        </div>
      </div>
    );
  }
}


export default SignUp;

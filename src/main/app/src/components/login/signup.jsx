import React, { Component } from "react";
import { Form } from "react-bootstrap";


class SignUp extends Component {
  constructor(args) {
    super(args);
  }

  render() {
    return (
      <div className="sign-up">
        <h4 className="card-title text-center mb-4 login-title">Register</h4>
        <div className="row">
          <div className="col-md-6">
            <div className="md-form">
              <input type="text" className="form-control" />
              <label>First Name</label>
            </div>
          </div>
          <div className="col-md-6">
            <div className="md-form">
              <input type="text" className="form-control" />
              <label>Last Name</label>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6">
            <div className="md-form">
              <input type="password" className="form-control" />
              <label>Password</label>
            </div>
          </div>
          <div className="col-md-6">
            <div className="md-form">
              <input type="password" className="form-control" />
              <label>Confirm Password</label>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col col-md 12">
            <div className="md-form">
              <input type="email" className="form-control" />
              <label>Email</label>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col col-md-12">
            <Form.Group controlId="signupForm.textArea">
              <Form.Label>Address</Form.Label>
              <Form.Control as="textarea" rows="2" resize={false} />
            </Form.Group>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6">
            <div className="md-form">
              <input type="text" className="form-control" />
              <label>Phone Number</label>
            </div>
          </div>
          <div className="col-md-6">
            <div className="md-form">
              <input type="text" className="form-control" />
              <label>Pincode</label>
            </div>
          </div>
        </div>
      </div>
    );
  }
}


export default SignUp;

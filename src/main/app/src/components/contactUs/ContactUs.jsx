import React, { Component } from 'react';
import { Form, Col, Button } from 'react-bootstrap';

import InputField from './InputField';
import { validationError } from './required';
import ContactMap from './ContactMap';
import './contact.scss';
class ContactUs extends Component {
    constructor(props) {
        super(props);
        this.state = {
            name: '',
            address: '',
            phone: '',
            email: '',
            pincode: '',
            message: '',
            street: '',
            address_validator: '',
            phone_validator: '',
            email_validator: '',
            name_validator: '',
            pincode_validator: '',
            message_validator: '',
            street_validator: '',
        };
    }

    validateForm() {
        let status = true;
        const specialChars = /^[A-Za-z\d\s]+$/;
        const alphabets = /[a-z]/i;
        const hasNumber = /\d/;
        //  name handler
        if (!this.state.name) {
            status = false;
            this.setState({ name_validator: validationError });
        }
        else if (!specialChars.test(this.state.name)) {
            status = false;
            this.setState({ name_validator: "Special characters not allowed" });
        } else if (this.state.name.length < 3 || this.state.name.length > 20) {
            status = false;
            this.setState({ name_validator: "Name length should be 3 - 20 characters" });
        } else if (hasNumber.test(this.state.name)) {
            status = false;
            this.setState({ name_validator: "Invalid Name" });
        }

        // validate email 
        if (!this.state.email) {
            status = false;
            this.setState({ email_validator: validationError });
        }

        // validate Address 
        if (!this.state.address) {
            status = false;
            this.setState({ address_validator: validationError });
        }

        // // validate pincode 
        // if (!this.state.pincode) {
        //     status = false;
        //     this.setState({ pincode_validator: validationError });
        // }

        //vaidate Pincode
        // if (!this.state.pincode) {
        //     status = false;
        //     this.setState({ pincode_validator: validationError });
        // } else if (alphabets.test(this.state.pincode)) {
        //     status = false;
        //     this.setState({ pincode_validator: "Must be a Number" });
        // }

        //vaidate Mobile Number
        if (!this.state.phone) {
            status = false;
            this.setState({ phone_validator: validationError });
        } else if (alphabets.test(this.state.phone)) {
            status = false;
            this.setState({ phone_validator: "Must be a Number" });
        } else if (this.state.phone.length < 10 || this.state.phone.length > 15) {
            status = false;
            this.setState({ phone_validator: "Mobile Number Not Valid" });
        }

        return status;
    }

    nameHandler = (e) => {
        this.setState({ name: e.target.value });
    }
    // streetHandler = (e) =>{
    //     this.setState({address:e.target.value});
    // }
    addressHandler = (e) => {
        this.setState({ address: e.target.value });
    }
    // pincodeHandler = (e) =>{
    //     this.setState({address:e.target.value});
    // }
    messageHandler = (e) => {
        this.setState({ message: e.target.value });
    }

    phoneNoHandler = (e) => {
        this.setState({ phone: e.target.value });
    }
         
    emailHandler = (e) => {
        this.setState({ email: e.target.value });
    }

    handleSubmit = (e) => {
        // const { title,date_from,date_to } = this.state;
        e.preventDefault();
        console.log(this.state)
        if (this.validateForm()) {
            console.log(this.state);
        }

    }
    render() {
        return (
            <div className="contact_style">
                <div class="banner-image" style={{ backgroundImage: `url(./images/banner-contact.jpg)` }}>
                    <div class="banner-wrapper">
                        <div class="service-title-block text-white text-center">
                            <h1>Contact Us</h1>
                            <p>Lorem ipsime</p>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        <div className="page_header">
                            <h1>Contact Us</h1>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-sm-6">
                            <div className="contact_form_outline">
                                <div className="contact_form_inner">
                                    <div className="form_title">
                                        <p>Send Us A Message </p>
                                    </div>
                                    <Form onSubmit={e => this.handleSubmit(e)} id="ContactForm">
                                        <Form.Row>
                                            <Form.Group className="form_field full_marg" as={Col} controlId="formInput">
                                                {/* <Form.Label>Address</Form.Label> */}
                                                <InputField type={"text"} errorText={this.state.name_validator}
                                                    placeholder={"Name"}
                                                    changeHandler={this.nameHandler} />
                                            </Form.Group>
                                            {/* <Form.Group className="form_field marg" as={Col} controlId="formInput">*/}
                                            {/* <Form.Label>Address</Form.Label> */}
                                            {/* <InputField type={"text"} errorText={this.state.phone_validator}
                                                    placeholder={"Phone No"}
                                                    changeHandler={this.phoneNoHandler} />
                                            </Form.Group>  */}
                                        </Form.Row>
                                        <Form.Row>
                                            <Form.Group className="form_field" as={Col} controlId="formInput">
                                                <InputField type={"text"} errorText={this.state.phone_validator}
                                                    placeholder={"Phone No"}
                                                    changeHandler={this.phoneHandler} />
                                            </Form.Group>
                                            <Form.Group className="form_field marg" as={Col} controlId="formInput">
                                                <InputField type={"text"} errorText={this.state.email_validator}
                                                    placeholder={"Email"}
                                                    changeHandler={this.emailHandler} />
                                            </Form.Group>
                                        </Form.Row>
                                        <Form.Row>
                                            <Form.Group className="form_field textarea" id="adText" as={Col} controlId="formInput">
                                                {/* <Form.Label>Address</Form.Label> */}

                                                <InputField type={"text"} errorText={this.state.address_validator}
                                                    placeholder={"Address"} textarea="textarea"
                                                    changeHandler={this.addressHandler} />
                                                {/* <InputField type={"text"} errorText={this.state.address_validator}
                                                    placeholder={"Address"}
                                                    changeHandler={this.addressHandler} /> */}
                                            </Form.Group>
                                        </Form.Row>
                                        {/* <Form.Row>
                                            <Form.Group className="form_field" as={Col} controlId="formInput">
                                                <InputField type={"text"} errorText={this.state.address_validator}
                                                    placeholder={"Address"}
                                                    changeHandler={this.addressHandler} />
                                            </Form.Group>
                                            <Form.Group className="form_field marg" as={Col} controlId="formInput">
                                                <InputField type={"text"} errorText={this.state.pincode_validator}
                                                    placeholder={"Pin code"}
                                                    changeHandler={this.pincodeHandler} />
                                            </Form.Group>
                                        </Form.Row> */}

                                        <Form.Row>
                                            <Form.Group className="form_field textarea" as={Col} controlId="exampleForm.ControlTextarea1">
                                                {/* <Form.Label>Address</Form.Label> */}
                                                <InputField type={"text"} errorText={this.state.message_validator}
                                                    placeholder={"Message"} textarea="textarea"
                                                    changeHandler={this.messageHandler} />
                                            </Form.Group>
                                        </Form.Row>
                                        <Form.Row>
                                            <div className="button_section">
                                                <div className="save_btn_div">
                                                    <Button variant="primary" type="submit">
                                                        submit
                                                    </Button>
                                                </div>
                                            </div>
                                        </Form.Row>
                                    </Form>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-6 p-0">
                            <div className="our_address_outline" style={{ backgroundImage: `url(./images/plumb1.jpg)` }}>
                                <div className="background_opacity">
                                    <ul className="our_add_ul">
                                        <li>
                                            <h4>Address</h4>
                                            <div>No. 25 A, 2<sup>nd</sup> Floor, Aishwaryam Complex,</div>
                                            <div>Redhills High Road, Kolathur,</div>
                                            <div>Chennai - 600 099.</div>
                                        </li>
                                        <li>
                                            <h4>Lets Talk</h4>
                                            <div><a href="tel:+91 44 25562511" >+91 44 25562511</a></div>
                                        </li>
                                        <li>
                                            <h4>General Support</h4>
                                            <div><a href="mailto:enquiry@bitracetech.com">enquiry@bitracetech.com</a></div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* <div className="row">
                        <div className="contact_map_outline">
                            <ContactMap />
                        </div>
                    </div> */}
                </div>
            </div>
        );
    }
}

export default ContactUs;
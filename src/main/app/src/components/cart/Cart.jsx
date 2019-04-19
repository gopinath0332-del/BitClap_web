import React, { Component, Fragment } from "react";
import { autobind } from 'core-decorators';
import * as validator from "validator";
import { ScaleLoader } from "react-spinners";


import "./cart.scss";
import Util from '../../app/utilities';
import * as service from "../../app/services";
import Panel from "../order/panel";

@autobind
class Enquiry extends Component {
  constructor(args) {
    super(args);

    this.state = {
      loader: false,
      queries: Util.getEnquiryStorage()
    };
  }
  onQuery() {
    const value = this.phone.value;
    if (!value) {
      $(this.phone).addClass("invalid");
    } else if (!validator.isNumeric(value) || value.length > 10 || value.length < 10) {
      $(this.phone).addClass("invalid");
    }
    this.fetchQuery(value);

  }
  fetchQuery(num) {
    this.setState({ loader: true });
    service.getquery(num).then(({ data }) => {
      this.setState({ loader: false });
    }).catch(error => {
      this.setState({ loader: false });
    });
  }
  phoneChange() {
    $(this.phone).removeClass("invalid");
  }
  render() {
    return (<div className="cart col col-md-12">
      <h4>Your Enquires</h4>
      {
        this.state.queries.length === 0 &&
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
          <button className="btn btn-primary" onClick={this.onQuery}>Query</button>
        </div>
      }

      {
        this.state.loader && <div className="card loader-card">
          <ScaleLoader
            sizeUnit={"px"}
            size={150}
            color={'#2bbbad'}
            loading={this.state.loader}
          />
        </div>
      }
      <Fragment>
        {
          this.state.queries.map((item, index) => (<Panel {...item}
            onOrderDetail={this.onOrderDetail}
            refreshOrders={this.fetchOrders}
            key={index} />))
        }
      </Fragment>

    </div>);
  }
}

export default Enquiry

import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';

@autobind
class Portfolios extends Component {
  onRedirect(id) {
    this.props.history.push(`/service?id=${id}`);
  }
  render() {
    return (
      <div className="row">
        {
          this.props.services.map((item, index) => (
            <div key={index} className="col-lg-4 col-sm-6 portfolio-item">
              <div className="shadow card h-100">
                <div className="view overlay">
                  <img className="card-img-top" src={`./images/${item.imgsmall}`} alt="Card image cap" />
                  <a onClick={this.onRedirect.bind(this, item.sid)}>
                    <div className="mask rgba-white-slight waves-effect waves-slight" />
                  </a>
                </div>
                <div className="card-body">
                  <h4 className="card-title">
                    <a onClick={this.onRedirect.bind(this, item.sid)}>{item.sname}</a>
                  </h4>
                  <p className="card-text">{item.description}</p>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    );
  }
}

Portfolios.defaultProps = {
  services: []
};

export default withRouter(Portfolios);

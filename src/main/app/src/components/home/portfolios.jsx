import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';

@autobind
class Portfolios extends Component {
  render() {
    return (
      <div className="row">
        {
          this.props.services.map((item, index) => (
            <div key={index} className="col-lg-4 col-sm-6 portfolio-item">
              <div className="shadow card h-100">
                <div className="view overlay">
                  <img className="card-img-top" src={`./images/${item.imgUrl}.png`} alt="Card image cap" />
                  <a href="#!">
                    <div className="mask rgba-white-slight waves-effect waves-slight"/>
                  </a>
                </div>
                {/*  <a><img className="card-img-top" src={`./images/${item.imgUrl}.png`} alt=""/></a>
               */}
                <div className="card-body">
                  <h4 className="card-title">
                    <a href="#">{item.name}</a>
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

import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import Util from "../../app/utilities";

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
                <div className="view overlay box">
                  { /*
                    item.marketInfo &&
                    <div className="ribbon">
                      <span>{item.marketInfo}</span>
                    </div>
                    */
                  }

                  {/* <img className="card-img-top" src={`./images/${item.imgsmall}`} alt="Card image cap" /> */}
                  <LazyLoadImage className="card-img-top"
                    src={`./images/${item.imgsmall}`}
                  />
                  <a onClick={this.onRedirect.bind(this, item.sid)}>
                    <div className="mask rgba-white-slight waves-effect waves-slight" />
                  </a>
                </div>
                <div className="card-body">
                  <h4 className="card-title">
                    <a onClick={this.onRedirect.bind(this, item.sid)}>{item.sname}</a>
                    {
                      item.marketInfo &&
                      <span className="market-info">
                        - <i className="la-money la" />{item.marketInfo}</span>
                    }
                  </h4>
                  <p className="card-text">{
                    item.description.split(Util.appDelimiter).length > 1 ?
                      <ul>
                        {
                          item.description.split(Util.appDelimiter)
                            .map((lb, index) => {
                              return <li key={index}>{lb}</li>
                            })
                        }
                      </ul> :
                      item.description
                  }</p>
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

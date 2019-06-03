import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import classnames from "classnames";
import { LazyLoadImage } from 'react-lazy-load-image-component';
import Util from '../../app/utilities';

class Header extends Component {
  render() {
    return (
      <header>
        <div id="carouselIndicators" className="carousel slide" data-ride="carousel">
          <ol className="carousel-indicators">
            {
              this.props.services.map((item, index) => (
                <li key={index} data-target="#carouselIndicators" data-slide-to={`${index}`}
                  className={classnames({ active: index === 0 })} />))
            }
          </ol>
          <div className="carousel-inner" role="listbox">
            {
              this.props.services.map((item, index) => (
                <div key={index} className={classnames("carousel-item", { active: index === 0 })}>
                  <LazyLoadImage className="card-img-top"
                    src={`./images/${item.bannerUrl}`}
                  />
                  <div className="carousel-caption d-none d-md-block">
                    <div className="caption-content">
                      <h3 className="title">{item.sname}</h3>
                      <p className="desc">
                        {
                          item.sdesc
                            .split(Util.appDelimiter).length > 1 ?
                            <ul>
                              {item.sdesc
                                .split(Util.appDelimiter)
                                .map((item, index) => (<li key={index}>{item}</li>))}
                            </ul> :
                            item.sdesc
                        }

                      </p>
                      {
                        item.marketInfo &&
                        <div className="marker-info">
                          <i className="la la-money" />
                          {item.marketInfo}
                        </div>
                      }
                    </div>
                  </div>
                </div>
              ))
            }
          </div>
          <a className="carousel-control-prev" href="#carouselIndicators" role="button" data-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="sr-only">Previous</span>
          </a>
          <a className="carousel-control-next" href="#carouselIndicators" role="button" data-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="sr-only">Next</span>
          </a>
        </div>
      </header>
    );
  }
}

Header.defaultProps = {
  services: []
};

export default withRouter(Header);

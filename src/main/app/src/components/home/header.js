import React,{Component} from "react";
import {withRouter} from "react-router-dom";

class Header extends  Component{
  render() {
    return (
      <header>
        <div id="carouselExampleIndicators" className="carousel slide" data-ride="carousel">
          <ol className="carousel-indicators">
            <li data-target="#carouselExampleIndicators" data-slide-to="0" className="active"/>
            <li data-target="#carouselExampleIndicators" data-slide-to="1"/>
            <li data-target="#carouselExampleIndicators" data-slide-to="2"/>
          </ol>
          <div className="carousel-inner" role="listbox">
            <div className="carousel-item active" style={{backgroundImage: `url('./images/1900x1080.png')`}}>
              <div className="carousel-caption d-none d-md-block">
                <h3>First Slide</h3>
                <p>First Slide Description</p>
              </div>
            </div>
            <div className="carousel-item" style={{backgroundImage: `url('./images/1900x1080.png')`}}>
              <div className="carousel-caption d-none d-md-block">
                <h3>Second Slide</h3>
                <p>Second Slide Description</p>
              </div>
            </div>
            <div className="carousel-item" style={{backgroundImage: `url('./images/1900x1080.png')`}}>
              <div className="carousel-caption d-none d-md-block">
                <h3>Third Slide</h3>
                <p>Third Slide Description</p>
              </div>
            </div>
          </div>
          <a className="carousel-control-prev" href="#carouselExampleIndicators" role="button" data-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"/>
            <span className="sr-only">Previous</span>
          </a>
          <a className="carousel-control-next" href="#carouselExampleIndicators" role="button" data-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"/>
            <span className="sr-only">Next</span>
          </a>
        </div>
      </header>
    );
  }
}

export default withRouter(Header);

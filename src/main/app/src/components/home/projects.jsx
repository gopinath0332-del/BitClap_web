import React, { Component } from "react";
import classnames from "classnames";

class Projects extends Component {
  render() {
    return (<div className="projects-home row">
      <h2>Projects</h2>
      <div id="projectCarousel" className="carousel slide" data-ride="carousel">
        <ol className="carousel-indicators">
          {
            this.props.projects.map((item, index) => (
              <li key={index} data-target="#projectCarousel" data-slide-to={`${index}`}
                className={classnames({ active: index === 0 })} />))
          }
        </ol>
        <div className="carousel-inner" role="listbox">
          {
            this.props.projects.map((item, index) => (
              <div key={index} className={classnames("carousel-item", { active: index === 0 })}
                style={{ backgroundImage: `url('./images/${item.imgUrl}')` }}>
                <div className="carousel-caption d-none d-md-block">
                  <h3 className="title">{item.sname}</h3>
                </div>
              </div>
            ))
          }
        </div>
        <a className="carousel-control-prev" href="#projectCarousel" role="button" data-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="sr-only">Previous</span>
        </a>
        <a className="carousel-control-next" href="#projectCarousel" role="button" data-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="sr-only">Next</span>
        </a>
      </div>
    </div>);
  }
}

export default Projects;

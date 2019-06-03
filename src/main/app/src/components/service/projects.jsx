import React, { Component } from "react";
import List from "../view/list/List";

class Projects extends Component {
  render() {
    const items = this.props.items.map((item, index) => (
      <div className="col col-md-5 project-item" key={index}>
        <div className="col col-md-8">
          <div>
            <h5>Customer Name</h5>
            <p>{item.customer}</p>
          </div>
          <div>
            <h5>Requirement</h5>
            <p>{item.description}</p>
          </div>
          <div>
            <h5>Completed On</h5>
            <p>{item.completionDate}</p>
          </div>
          <div>
            <h5>Expert</h5>
            <p>{item.surveyorName}</p>
          </div>
        </div>
      </div>
    ));
    return (
      <div className="projects-component">
        <h4 className="pane-title">Projects</h4>
        <div className="projects col col-md-12">
          <List items={items} itemsPerPage={2} />
        </div>
      </div>
    );
  }
}

export default Projects;

import React, { Component } from "react";


const projects = [{
  customer: "sundeep",
  bookedOn: "Jan 30, 2019",
  expert: "Ram"
}, {
  customer: "Kulkurani",
  bookedOn: "Jan 10, 2019",
  expert: "Vivek"
}];

class Projects extends Component {
  render() {
    return (
      <div className="projects-component">
        <h4 className="pane-title">Projects</h4>
        <div className="projects col col-md-12">
          {
            projects.map((item, index) => (
              <div className="col col-md-6 project-item" key={index}>
                <div>
                  <h5>Customer Name</h5>
                  <p>{item.customer}</p>
                </div>
                <div>
                  <h5>Booked On</h5>
                  <p>{item.bookedOn}</p>
                </div>
                <div>
                  <h5>Expert</h5>
                  <p>{item.expert}</p>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    );
  }
}

export default Projects;

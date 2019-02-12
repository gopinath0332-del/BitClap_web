import React, { Component } from "react";


class FAQ extends Component {

  render() {
    return (
      <div className="faq-component">
        <h4 className="pane-title">Faq</h4>
        <div className="faq">
          <ul>
            <li>
              <h4> Why Bitclap?</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam</p>
            </li>
            <li>
              <h4> How to schedule?</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam</p>
            </li>
          </ul>
        </div>
      </div>
    )
  }
}


export default FAQ;

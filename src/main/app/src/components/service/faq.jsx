import React, { Component } from "react";


class FAQ extends Component {

  render() {
    return (
      <div className="faq-component">
        <h4 className="pane-title">Faq</h4>
        <div className="faq">
          <ul>
            {
              this.props.items.map((item, index) => (
                <li key={index}>
                  <h4>{item.question}</h4>
                  <p>{item.answer}</p>
                </li>
              ))
            }
          </ul>
        </div>
      </div>
    )
  }
}


export default FAQ;

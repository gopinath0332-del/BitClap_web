import React,{Component} from "react";
import { withRouter } from "react-router-dom";
import { autobind } from 'core-decorators';

@autobind
class Navigation extends Component {
  onHome(){
    this.props.history.push("/");
  }
  render() {
    console.log("navigation props ",this.props);
    return (
      <nav className="navbar fixed-top navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand" onClick={this.onHome} >Bitclap</a>
          <button className="navbar-toggler navbar-toggler-right" type="button" data-toggle="collapse"
                  data-target="#navbarResponsive" aria-controls="navbarResponsive" aria-expanded="false"
                  aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"/>
          </button>
          <div className="collapse navbar-collapse" id="navbarResponsive">
            <ul className="navbar-nav ml-auto">
              <li className="nav-item">
                <a className="nav-link" href="./">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="./about">Services</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="./about">Login/Signup</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="./users">Help</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  }
}

export  default  withRouter(Navigation);

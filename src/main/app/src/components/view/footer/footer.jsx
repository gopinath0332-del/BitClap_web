import React,{Component} from "react";
import "./footer.scss";
import { Link } from 'react-router-dom';

class Footer extends Component{
  onRedirect = (root) =>{
    this.props.history.push(root);
  }
  render() {
    return(
      <footer className="py-5" style={{backgroundImage: "url(./images/dark-branded-bg.png)"}}>
         <div className="container text-center text-md-left">
          <div className="row">
                <div className="col-md-6 mt-md-0 mt-3">
                  <h5 className="text-uppercase">Footer Content</h5>
                  <p>Here footer content.</p>
                </div>
                <hr className="clearfix w-100 d-md-none pb-3" />
                <div className="col-md-3 mb-md-0 mb-3">
                  <h5 className="text-uppercase">Links</h5>
                  <ul className="list-unstyled">
                    <li>
                      <Link to="/">Home</Link>
                    </li>
                    <li>
                      <Link to="/order">Orders</Link>
                    </li>
                    <li>
                      <Link to="/contact">Contact Us</Link>
                      {/* <a onClick={this.onRedirect("/contact")}>Contact Us</a> */}
                    </li>
                    <li>
                      <Link to="/conditions">Terms & Conditions</Link>
                    </li>
                  </ul>
                </div>
                <div className="col-md-3 mb-md-0 mb-3">
                  <h5 className="text-uppercase">Links</h5>
                  <ul className="list-unstyled">
                    <li>
                      <Link to="/">Link</Link>
                    </li>
                    <li>
                      <Link to="/">Link</Link>
                    </li>
                    <li>
                      <Link to="/">Link</Link>
                    </li>
                    <li>
                      <Link to="/">Link</Link>
                    </li>
                  </ul>
                </div>
              </div>
          </div>
        <div className="container">
          <p className="m-0 text-center text-white">Copyright &copy; Bitrace Solutions 2018</p>
        </div>
      </footer>
    );
  }
}

export default Footer;

import React,{Component} from "react";
import "./footer.sass";

class Footer extends Component{
  render() {
    return(
      <footer className="py-5">
        <div className="container">
          <p className="m-0 text-center text-white">Copyright &copy; Bitrace Solutions 2018</p>
        </div>
      </footer>
    );
  }
}

export default Footer;

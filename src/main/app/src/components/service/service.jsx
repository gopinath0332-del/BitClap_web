import React, {Component} from "react";
import { withRouter } from "react-router-dom";


class Service extends Component {
  constructor(args){
    super(args);
  }
  render(){
    return(
      <div> Service component </div>
    )
  }
}

export default withRouter(Service);

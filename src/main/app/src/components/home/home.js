import React,{Component, Fragment} from "react";
import {withRouter} from "react-router-dom";
import {autobind} from 'core-decorators';

import Header from "./header";

@autobind
class Home extends Component{
  render() {
    return(
      <Fragment>
        <Header/>
      </Fragment>
    );
  }
}

export default withRouter(Home);

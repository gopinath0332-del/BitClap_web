import React, {Component, Fragment} from "react";
import {withRouter} from "react-router-dom";
import {autobind} from 'core-decorators';

import Header from "./header";
import Portfolios from "./portfolios";
import Review from "./review";

import "./home.scss";

//TODO: get the servcie details from rest api
const services = [{
  id: 1,
  name: "Carpenting",
  shortDesc: "Carpenting description",
  description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur eum",
  bannerUrl: "1900x1080",
  imgUrl: "CCTV_750x450"
},{
  id: 2,
  name: "CCTV",
  shortDesc: "CCTV description",
  description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur eum",
  bannerUrl: "1900x1080",
  imgUrl: "700x400"
},{
  id: 3,
  name: "Construction",
  shortDesc: "Construction description",
  description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur eum",
  bannerUrl: "1900x1080",
  imgUrl: "700x400"
},{
  id: 4,
  name: "Electrical",
  shortDesc: "Electrical description",
  description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur eum",
  bannerUrl: "1900x1080",
  imgUrl: "700x400"
},{
  id: 4,
  name: "Modular Kitchen",
  shortDesc: "Modular Kitchen description",
  description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur eum",
  bannerUrl: "1900x1080",
  imgUrl: "700x400"
},{
  id: 5,
  name: "Painting",
  shortDesc: "Painting description",
  description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur eum",
  bannerUrl: "1900x1080",
  imgUrl: "700x400"
},{
  id: 6,
  name: "Plan and Design",
  shortDesc: "Plan and Design description",
  description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur eum",
  bannerUrl: "1900x1080",
  imgUrl: "700x400"
},{
  id: 7,
  name: "Truss Work",
  shortDesc: "Truss Work description",
  description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur eum",
  bannerUrl: "1900x1080",
  imgUrl: "700x400"
}];

@autobind
class Home extends Component {
  constructor(args){
    super(args);

  }
  render() {
    return (
      <Fragment>
        <Header services={services}/>
        <div className="container">
          <h1 className="my-4">Welcome to Bitclap</h1>
          <Portfolios services={services}/>
          <Review/>
        </div>
      </Fragment>
    );
  }
}

export default withRouter(Home);

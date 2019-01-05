import React, {Fragment} from "react";
import {BrowserRouter as Router, Route} from "react-router-dom";
import {Provider} from "react-redux";

import "./app.scss";

import Navigation from "../components/view/nav/nav";
import Home from "../components/home/home";
import Footer from "../components/view/footer/footer";

import store from "./store";

const About = () => <h2>About Page</h2>;
const Users = () => <h2>Users</h2>;

const appName = window.location.pathname.substr(0, window.location.pathname.lastIndexOf('/'));
const AppRouter = () => (
  <Provider store={store}>
    <Router basename={appName}>
      <Fragment>
        <Navigation/>
        <Route path="/" exact component={Home}/>
        <Route path="/about" component={About}/>
        <Route path="/users" component={Users}/>
        <Footer/>
      </Fragment>
    </Router>
  </Provider>
);

export default AppRouter;

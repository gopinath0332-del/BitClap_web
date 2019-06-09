import React, { Fragment } from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import { Provider } from "react-redux";

import "./app.scss";

import Navigation from "../components/view/nav/nav";
import Home from "../components/home/home";
import Service from "../components/service/service";
import PageNotFound from "../components/view/404/pageNotFound";
import Footer from "../components/view/footer/footer";
import ScrollTop from "../components/view/nav/scrollTop";
import Order from '../components/order/order';
import Cart from "../components/cart/Cart";
import AdminLogin from "../components/admin/login/Login";
import Help from "../components/help/Help";
import ContactUs from "../components/contactUs/ContactUs";
import TermsCondition from "../components/termsAndCondition/TermsCondition";

import store from "./store";
import Admin from '../components/admin';
import AdminCart from "../components/admin/enquiry/Enquiry";



const appName = window.location.pathname.substr(0, window.location.pathname.lastIndexOf('/'));
const AppRouter = () => (
  <Provider store={store}>
    <Router basename={appName}>
      <ScrollTop>
        <Navigation />
          <Switch>
            <Route path="/" exact component={Home} />
            <Route path="/service:id?" component={Service} />
            <Route path="/order:id?" component={Order} />
            <Route path="/cart" component={Cart} />
            <Route path="/login" component={AdminLogin} />
            <Route path="/admin" component={Admin} />
            <Route path="/admin-cart" component={AdminCart} />
            <Route path="/help" component={Help} />
            <Route path="/contact" component={ContactUs} />
            <Route path="/conditions" component={TermsCondition} />
            <Route path='*' exact component={PageNotFound} />
          </Switch>
        <Footer />
      </ScrollTop>
    </Router>
  </Provider>
);

export default AppRouter;

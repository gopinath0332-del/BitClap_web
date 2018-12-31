import React, {Fragment} from "react";
import {BrowserRouter as Router, Route, Link} from "react-router-dom";
import Navigation from "../components/view/nav/nav";
import Header from "../components/view/header";

const Index = () => {
  return <h2>Home</h2>;
};
const About = () => <h2>About Page</h2>;
const Users = () => <h2>Users</h2>;

const appName = window.location.pathname.substr(0, window.location.pathname.lastIndexOf('/'));
const AppRouter = () => (
  <Router basename={appName}>
    <Fragment>
      <Navigation/>
      <Header/>
      <div>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/users">Users</Link>
            </li>
          </ul>
        </nav>

        <Route path="/" exact component={Index}/>
        <Route path="/about" component={About}/>
        <Route path="/users" component={Users}/>
      </div>
    </Fragment>
  </Router>
);

export default AppRouter;

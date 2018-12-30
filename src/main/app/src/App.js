import React from "react";
import {BrowserRouter as Router, Route, Link} from "react-router-dom";

const Index = () => <h2>Home</h2>;
const About = () => <h2>About Page</h2>;
const Users = () => <h2>Users</h2>;

const appName = window.location.pathname.substr(0, window.location.pathname.lastIndexOf('/'));
const AppRouter = () => (
  <Router basename={appName}>
    <div>
      <img src="./images/750x300.png" alt="dummy"/>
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
  </Router>
);

export default AppRouter;

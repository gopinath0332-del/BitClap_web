import React, {Component} from "react"


class Login extends Component{
  render() {
    return(
      <div className="modal fade" id="loginWindow">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Login Form</h3>
              <button type="button" className="close" data-dismiss="modal">&times;</button>
            </div>
            <div className="modal-header">
              <form role="form">
                <div className="form-group">
                  <input type="email" className="form-control" placeholder="Email"/>
                  <input type="password" className="form-control" placeholder="Password"/>
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary btn-block">Log In</button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Login;

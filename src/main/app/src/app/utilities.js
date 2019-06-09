export default class Util {

  static appDelimiter = "#@#";

  /**
   * App base url
   */
  static getAppUrl() {
    if (process.env.NODE_ENV == "development") {
      return "http://34.74.254.138:8080/bitclapapi/v1";
    } else {
      return `${window.location.origin}/bitclapapi/v1`;
    }
  }

  static setUsername(name, auth, phone, ecount) {
    sessionStorage.setItem("username", name);
    auth && sessionStorage.setItem("q", btoa(auth));

    phone && sessionStorage.setItem("phone", phone);

    (ecount != undefined && ecount != null) && localStorage.setItem("enqCount", ecount);
  }

  static getUsername() {
    return sessionStorage.getItem("username");
  }

  static getAuthKey() {
    return sessionStorage.getItem("q") ? atob(sessionStorage.getItem("q")) : null;
  }

  static getPhone() {
    return sessionStorage.getItem("phone");
  }

  static clearUsername() {
    sessionStorage.removeItem("q");
    sessionStorage.removeItem("username");
    sessionStorage.removeItem("phone");
  }

  static updateEnquiryStorage(payload) {
    // let items = [payload];
    // if (sessionStorage.enquiry) {
    //   items = JSON.parse(sessionStorage.enquiry);
    //   items.push(payload);
    // }
    // sessionStorage.setItem("enquiry", JSON.stringify(items));
    localStorage.setItem("enqCount", this.getEnquiryCount() + 1);
  }

  static lowerEnqCount() {
    localStorage.setItem("enqCount", this.getEnquiryCount() - 1);
  }

  static getEnquiryCount() {
    const count = parseInt(localStorage.enqCount || 0);
    return  count <= 0 ? 0 : count;
  }
  static getEnquiryStorage() {
    return sessionStorage.enquiry ? JSON.parse(sessionStorage.enquiry) : []
  }
  static setAdminLogin(name, auth) {
    sessionStorage.setItem("adminLogin", name);
    auth && sessionStorage.setItem("q", btoa(auth));
  }
  static getAdminLogin() {
    return sessionStorage.adminLogin || null;
  }
  static cleanAdminLogin() {
    sessionStorage.removeItem("adminLogin");
    sessionStorage.removeItem("username");
    sessionStorage.removeItem("phone");
    sessionStorage.removeItem("q");
  }

}

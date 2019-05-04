export default class Util {

  /**
   * App base url
   */
  static getAppUrl() {
    if (process.env.NODE_ENV == "development") {
      return "http://34.74.254.138:8080/bitclapapi/v1";
    } else {
      return `${window.location.origin}/bitclapapi/v1`;
    }
    // return "http://34.74.254.138:8080/bitclapapi/v1";
  }

  static getAuthKey(){
    return "autheky";
  }

  static updateEnquiryStorage(payload) {
    let items = [payload];
    if (sessionStorage.enquiry) {
      items = JSON.parse(sessionStorage.enquiry);
      items.push(payload);
    }
    sessionStorage.setItem("enquiry", JSON.stringify(items));
    localStorage.setItem("enqCount", items.length);
  }

  static getEnquiryCount() {
    return localStorage.enqCount || 0;
  }
  static getEnquiryStorage() {
    return sessionStorage.enquiry ? JSON.parse(sessionStorage.enquiry) : []
  }
  static setAdminLogin(name) {
    sessionStorage.setItem("adminLogin", name);
  }
  static getAdminLogin() {
    return sessionStorage.adminLogin || null;
  }
  static cleanAdminLogin(){
    sessionStorage.removeItem("adminLogin");
  }
  static clearUsername(){
    // sessionStorage.removeItem("adminLogin");
    // sessionStorage.removeItem("username");
  }
}

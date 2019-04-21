export default class Util {

  /**
   * App base url
   */
  static getAppUrl() {
    return "http://localhost:3000/v1";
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
}

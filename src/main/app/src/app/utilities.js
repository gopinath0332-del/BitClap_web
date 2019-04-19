export default class Util {

  /**
   * App base url
   */
  static getAppUrl() {
    return "http://localhost:3000/v1";
  }

  static updateEnquiryStorage(payload) {
    let items = [payload];
    if (sessionStorage.enuqiry) {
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
    return sessionStorage.enuqiry ? JSON.parse(sessionStorage.enuqiry) : []
  }
}

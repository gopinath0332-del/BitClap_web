import axios from 'axios';
import Util from './utilities';


const getAxiosService = () => {
  const instance = axios.create({
    headers: {
      'Content-Type': 'application/json',
      "authorization": Util.getAuthKey()
    }
  });
  // response interceptors
  instance.interceptors.response.use(function (response) {
    //TODO: Enable below lines once auth is ready.
    /*if(!localStorage.auth){
      Util.clearUsername();
      window.location.reload();
      return null;
    }*/
    return response;
  }, function (error) {
    const {
      status
    } = error.response;
    // log out application if status is 401/403
    if (status == 401 || status == 403) {
      // Util.clearUsername();
      // window.location.reload();
    }
    return Promise.reject(error);
  });
  return instance;
};




/**
 * Api to get services
 */
export const getServices = () => getAxiosService().get(`${Util.getAppUrl()}/services`);

/**
 * Api to get services by id.
 * @param {*} id
 */
export const getServiceById = (id) => getAxiosService().get(`${Util.getAppUrl()}/service/id/${id}`);

export const getOrderId = (id) => getAxiosService().get(`${Util.getAppUrl()}/order/id/${id}`);

/**
 *  Api to get reviews
 */
export const getReviews = () => getAxiosService().get(`${Util.getAppUrl()}/reviews`);

export const getProjects = () => getAxiosService().get(`${Util.getAppUrl()}/projects`);

export const getEnquiries = () => getAxiosService().get(`${Util.getAppUrl()}/enquiry`);


export const getOrders = () => getAxiosService().get(`${Util.getAppUrl()}/orders`).then(response => {
  response.data = response.data.map(item => ({
    ...item,
    url: `${item.service_name.toLowerCase()}_700_400.jpg`
  }));
  return response;
});

export const placeOrder = (payload = {}) => getAxiosService().post(`${Util.getAppUrl()}/enquiry`, {
  ...payload
});

export const sendFeedback = (payload) => getAxiosService().post(`${Util.getAppUrl()}/reviews`, payload);

export const confirmOrder = (payload) => getAxiosService().post(`${Util.getAppUrl()}/booking`, payload);


export const updateBooking = (payload) => getAxiosService().put(`${Util.getAppUrl()}/booking`, payload);

export const cancelOrder = (payload) => getAxiosService().delete(`${Util.getAppUrl()}/enquiry`, payload);
export const getOrderById = (id) => getAxiosService().get(`${Util.getAppUrl()}/order/${id}`);

export const getquery = (num) => getAxiosService().get(`${Util.getAppUrl()}/query/${num}`);

export const doAdminLogin = (payload) => getAxiosService().post(`${Util.getAppUrl()}/auth/admin/login`, payload);

export const getAdminOrders = () => getAxiosService().get(`${Util.getAppUrl()}/orders/admin`).then(response => {
  response.data = response.data.map(item => ({
    ...item,
    url: `${item.service_name.toLowerCase()}_700_400.jpg`
  }));
  return response;
});

export const generateOtp = (number) => getAxiosService().get(`${Util.getAppUrl()}/otp/mobile/${number}`);

export const getExperts = () => getAxiosService().get(`${Util.getAppUrl()}/surveyor`);

export const getAdminOrderbyId = (id) => getAxiosService().get(`${Util.getAppUrl()}/order/admin/id/${id}`);


export const getUserByPhone = (phone) => getAxiosService().get(`${Util.getAppUrl()}/userprofile/mobile//${phone}`);
/**
 * Api to login.
 * @param {*} param0
 */
export const doLogin = (paylod) => getAxiosService().post(`${Util.getAppUrl()}/auth/login`, paylod);


export const doSignup = (payload) => getAxiosService().post(`${Util.getAppUrl()}/userprofile`, payload);

export const updateOrderDetail = (payload) => getAxiosService().post(`${Util.getAppUrl()}/order-detail`, payload);


export const updateAdminOrderStatus = (payload) => getAxiosService().put(`${Util.getAppUrl()}/bookingstatus`, payload);

export const assignExpert = (payload) => getAxiosService().put(`${Util.getAppUrl()}/surveyortoenquiry `, payload);

export const cancelAdminOrder = (payload) => getAxiosService().delete(`${Util.getAppUrl()}/booking`, payload);

export const getAdminEnquiries = () => getAxiosService().get(`${Util.getAppUrl()}/enquiry/admin`);

export const getAdminEnquiryById = (id) => getAxiosService().get(`${Util.getAppUrl()}/enquiry/admin/id/${id}`);


export const confirmAdminEnquiry = (payload) => getAxiosService().post(`${Util.getAppUrl()}/booking/admin`, payload);

import axios from 'axios';
import Util from './utilities';

/**
 * Api to get services
 */
export const getServices = () => axios.get(`${Util.getAppUrl()}/services`);

/**
 * Api to get services by id.
 * @param {*} id
 */
export const getServiceById = (id) => axios.get(`${Util.getAppUrl()}/service/id/${id}`);

/**
 *  Api to get reviews
 */
export const getReviews = () => axios.get(`${Util.getAppUrl()}/reviews`);

export const getProjects = () => axios.get(`${Util.getAppUrl()}/projects`);


export const getOrders = () => axios.get(`${Util.getAppUrl()}/orders`);

export const placeOrder = (payload={}) => axios.post(`${Util.getAppUrl()}/place-order`, {...payload});

export const sendFeedback = (payload) => axios.post(`${Util.getAppUrl()}/feedback`, payload);

export const confirmOrder = (payload) => axios.post(`${Util.getAppUrl()}/confirm-order`, payload);

export const getOrderById = (id) => axios.get(`${Util.getAppUrl()}/order/${id}`);

export const getquery = (num) => axios.get(`${Util.getAppUrl()}/query/${num}`);

export const doAdminLogin = (payload) => axios.post(`${Util.getAppUrl()}/admin/login`, payload);

export const getAdminOrders = () => axios.get(`${Util.getAppUrl()}/admin/orders`);

export const generateOtp = (number) => axios.get(`${Util.getAppUrl()}/otp/mobile/${number}`);

export const getExperts = () => axios.get(`${Util.getAppUrl()}/admin/experts`);

export const getAdminOrderbyId = (id) => axios.get(`${Util.getAppUrl()}/admin/order/${id}`);

/**
 * Api to login.
 * @param {*} param0
 */
export const doLogin = ({
  username,
  password
}) => axios.post(`${Util.getAppUrl()}/login`, {
  uname: username,
  password
});


export const doSignup = (payload) => axios.post(`${Util.getAppUrl()}/register`, payload);

export const updateOrderDetail = (payload) => axios.post(`${Util.getAppUrl()}/order-detail`, payload);

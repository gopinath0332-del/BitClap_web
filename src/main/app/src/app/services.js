import axios from 'axios';
import Util from './utilities';

/**
 * Api to get services
 */
export const getServices = () => axios.get(`${Util.getAppUrl()}/v1/services`);

/**
 * Api to get services by id.
 * @param {*} id
 */
export const getServiceById = (id) => axios.get(`${Util.getAppUrl()}/v1/service/id/${id}`);

/**
 *  Api to get reviews
 */
export const getReviews = () => axios.get(`${Util.getAppUrl()}/v1/reviews`);

export const getProjects = () => axios.get(`${Util.getAppUrl()}/v1/projects`);


export const getOrders = () => axios.get(`${Util.getAppUrl()}/v1/orders`);

export const placeOrder = (payload={}) => axios.post(`${Util.getAppUrl()}/v1/place-order`, {...payload});

export const sendFeedback = (payload) => axios.post(`${Util.getAppUrl()}/v1/feedback`, payload);

export const confirmOrder = (payload) => axios.post(`${Util.getAppUrl()}/v1/confirm-order`, payload);

export const getOrderById = (id) => axios.get(`${Util.getAppUrl()}/v1/order/${id}`);

export const getquery = (num) => axios.get(`${Util.getAppUrl()}/v1/query/${num}`);

export const doAdminLogin = (payload) => axios.post(`${Util.getAppUrl()}/v1/admin/login`, payload);

export const getAdminOrders = () => axios.get(`${Util.getAppUrl()}/v1/admin/orders`);
export const getExperts = () => axios.get(`${Util.getAppUrl()}/v1/admin/experts`);

export const getAdminOrderbyId = (id) => axios.get(`${Util.getAppUrl()}/v1/admin/order/${id}`);


/**
 * Api to login.
 * @param {*} param0
 */
export const doLogin = ({
  username,
  password
}) => axios.post(`${Util.getAppUrl()}/v1/login`, {
  uname: username,
  password
});

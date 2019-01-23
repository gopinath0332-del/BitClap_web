import axios from 'axios';
import Util from './utilities';


/**
 * Api to get services
 */
export const getServices = () => axios.get(`${Util.getAppUrl()}/v1/services`);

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

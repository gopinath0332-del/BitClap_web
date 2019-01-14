import axios from 'axios';
import Util from './utilities';


/**
 * Api to get services
 */
export const getServices = () => axios.get(`${Util.getAppUrl()}/services`);

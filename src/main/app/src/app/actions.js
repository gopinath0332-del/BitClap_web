import * as actionTypes from "./actionTypes";
import {
  getServices,
  getServiceById
} from './services';

import * as data  from "./data";

/**
 * Method to set login/user name
 * @param payload
 * @returns {{payload: *, type: string}}
 */
export const setLoginName = payload => {
  sessionStorage.setItem("username", payload.name);
  return {
    type: actionTypes.SET_LOGIN_NAME,
    payload
  };
};

/**
 * Method to clear login name and other details
 * @returns {{type: string}}
 */
export const clearLogin = () => {
  sessionStorage.removeItem("username");
  return{
    type: actionTypes.CLEAR_LOGIN_NAME
  };
};


/**
 * Method to show login form
 * @returns {{type: string}}
 */
export const showLogin = () => ({
  type: actionTypes.SHOW_LOGIN
});

/**
 * Method to hide login modal
 * @returns {{type: string}}
 */
export const hideLogin = () => ({
  type: actionTypes.HIDE_LOGIN
});

/**
 * Method to store services
 * @param payload
 * @returns {{payload: *, type: string}}
 */
export const updateServices = (payload) => ({
  type: actionTypes.UPDATE_SERVICES,
  payload
});

/**
 * Method to ser current service
 * @param payload
 * @param {{payload: *, type: string}} payload
 */
export const setCurrentService = (payload) => ({
  type: actionTypes.SET_CURRENT_SERVICE,
  payload
});

/**
 * Method to fetch services
 */
export const fetchServices = () => {
  return (dispatch) => {
    return getServices().then(({data}) => {
      dispatch(updateServices(data));
    }).catch(error => {
      console.error("Error in fetching services ", error);
      // dispatch(updateServices([])); TODO: enable this line once integrated with back-end
      dispatch(updateServices(data.services));
    });
  };
};


/**
 * Method to fetch service by id
 * @param {*} id
 */
export const fetchServiceById = (id) =>{
  return (dispatch) => {
    return getServiceById(id).then(({data}) => {
      dispatch(setCurrentService(data));
    }).catch(error => {
      console.error("Error in fetching service by id ", error);
      // dispatch(updateServices([])); TODO: enable this line once integrated with back-end
      dispatch(setCurrentService(data.service));
    });
  };
};

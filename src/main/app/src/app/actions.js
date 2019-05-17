import * as actionTypes from "./actionTypes";
import {
  getServices,
  getServiceById,
  getReviews,
  getProjects,
  doLogin,
  getUserByPhone
} from './services';

import Util from "./utilities";

/**
 * Method to set login/user name
 * @param payload
 * @returns {{payload: *, type: string}}
 */
export const setLoginName = payload => {
  Util.setUsername(payload.name, payload.q, payload.phone, payload.ecount);
  return {
    type: actionTypes.SET_LOGIN_NAME,
    payload
  };
};

export const setUserDetails = payload => {
  Util.setUsername(payload.firstname);
  return {
    type: actionTypes.SET_USER_DETAIL,
    payload
  };
};


export const setAdminName = (payload, token) => {
  Util.setAdminLogin(payload, token);
  return {
    type: actionTypes.SET_ADMIN_NAME,
    payload
  };
};


/**
 * Method to clear login name and other details
 * @returns {{type: string}}
 */
export const clearLogin = () => {

  Util.cleanAdminLogin();
  return {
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
 * Method to update reviews
 * @param {*} payload
 */
export const updateReviews = (payload) => ({
  type: actionTypes.UPDATE_REVIEWS,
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


export const updateProjects = (payload) => ({
  type: actionTypes.UPDATE_PROJECTS,
  payload
});

export const updateEnqCount = (payload) => {
  Util.updateEnquiryStorage(payload);
  return {
    type: actionTypes.UPDATE_ENQUIRY_COUNT,
    payload
  };
};

export const fetchUserByPhone = (phone) => {
  return dispatch => {
    return getUserByPhone(phone).then(response => {
      dispatch(setUserDetails(response.data));
    });
  };
};

/**
 * Method to fetch services
 */
export const fetchServices = () => {
  return (dispatch) => {
    dispatch(fetchReviews());
    dispatch(fetchProjects());
    return getServices().then((response) => {
      const serviceData = response.data.map(item => ({
        ...item,
        bannerUrl: `${item.sname.toLowerCase()}_large.jpg`,
        imgsmall: `${item.sname.toLowerCase()}_700_400.jpg`
      }));
      dispatch(updateServices(serviceData));
    }).catch(error => {

    });
  };
};


/**
 * Method to fetch service by id
 * @param {*} id
 */
export const fetchServiceById = (id) => {
  return (dispatch) => {
    return getServiceById(id).then((response) => {
      response.data = {
        ...response.data,
        "imglarge": `${response.data.sname.toLowerCase()}_large.jpg`
      };
      dispatch(setCurrentService(response.data));
    }).catch(error => {
      console.error("Error in fetching service by id ", error);
      dispatch(setCurrentService([]));
    });
  };
};


export const fetchReviews = () => {
  return (dispatch) => {
    return getReviews().then(({
      data
    }) => {
      dispatch(updateReviews(data));
    }).catch(error => {
      console.error("Error in fetching reviews ", error);
      dispatch(updateReviews([]));
    });
  };
};
export const fetchProjects = () => {
  return (dispatch) => {
    return getProjects().then(({
      data
    }) => {
      dispatch(updateProjects(data));
    }).catch(error => {
      console.error("Error in fetching reviews ", error);
      dispatch(updateProjects([]));
    });
  };
};

/**
 *
 * @param {moblie,otp} paylod
 */
export const doUserLogin = (paylod, refresh = false) => {
  return dispatch => {
    return doLogin(paylod).then(response => {
      const {
        mobile,
        token,
        ecount = 0
      } = response.data;
      dispatch(setLoginName({
        name: mobile,
        phone: mobile,
        q: token,
        ecount
      }));
      dispatch(fetchUserByPhone(mobile));
      refresh && setTimeout(() => window.location.reload(), 1000);
      return response;
    });
  };
};

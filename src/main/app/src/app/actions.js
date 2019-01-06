import * as actionTypes from "./actionTypes";

/**
 * Method to set login/user name
 * @param payload
 * @returns {{payload: *, type: string}}
 */
export const setLoginName = payload => ({
  type: actionTypes.SET_LOGIN_NAME,
  payload
});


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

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

import * as actionTypes from "./actionTypes";

const defaultState = {
  app: {
    username: sessionStorage.getItem("username") || null,
    showLogin: false
  },
  services: []
};

export default function reducer(state = defaultState, action) {
  switch (action.type) {
    case actionTypes.UPDATE_SERVICES:
      {
        return {
          ...state,
          services: action.payload
        };
      }
    case actionTypes.SET_LOGIN_NAME: {
      return {
        ...state,
        app: {
          ...state.app,
          username: action.payload.name
        }
      };
    }
    case actionTypes.CLEAR_LOGIN_NAME: {
      return {
        ...state,
        app: {
          ...state.app,
          username: null
        }
      };
    }
    default:
      return {
        ...state
      };
  }
}

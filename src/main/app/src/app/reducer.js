import * as actionTypes from "./actionTypes";

const defaultState = {
  app: {
    username: null,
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
    default:
      return {
        ...state
      };
  }
}

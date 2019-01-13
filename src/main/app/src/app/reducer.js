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
    default:
      return {
        ...state
      }
  }
}

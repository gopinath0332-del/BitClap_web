import * as actionTypes from "./actionTypes";

const defaultState ={
  username: null
};

export default function reducer(state=defaultState,action) {
  switch (action.type) {
    default:
      return {
        ...state
      }
  }
}

import * as actionTypes from "./actionTypes";
import Util from "./utilities";
import {
  reviews
} from './data';


const defaultState = {
  app: {
    username: sessionStorage.getItem("username") || null,
    showLogin: false,
    reviews: [],
    projects: [],
    enquiry: []
  },
  currentService: {},
  services: [],
  admin:{
    logged: Util.getAdminLogin()
  },
  userProfile: null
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
    case actionTypes.UPDATE_PROJECTS:
      {
        return {
          ...state,
          app: {
            ...state.app,
            projects: action.payload
          }
        };
      }
    case actionTypes.UPDATE_ENQUIRY_COUNT:
      {
        return {
          ...state,
          app: {
            ...state.app,
            enquiry: [...state.app.enquiry, action.payload]
          }
        };
      }
    case actionTypes.SET_LOGIN_NAME:
      {
        return {
          ...state,
          app: {
            ...state.app,
            username: action.payload.name
          }
        };
      }
      case actionTypes.SET_ADMIN_NAME:
      {
        return {
          ...state,
          admin: {
            ...state.admin,
            logged: action.payload
          }
        };
      }
    case actionTypes.CLEAR_LOGIN_NAME:
      {
        return {
          ...state,
          app: {
            ...state.app,
            username: null
          },
          admin: {
            ...state.admin,
            logged: null
          }
        };
      }
    case actionTypes.SHOW_LOGIN:
      {
        return {
          ...state,
          app: {
            ...state.app,
            showLogin: true
          }
        };
      }
      case actionTypes.SET_USER_DETAIL:
      {
        return {
          ...state,
          app:{
            ...state.app,
            username: action.payload.firstname
          },
          userProfile: action.payload
        };
      }
    case actionTypes.HIDE_LOGIN:
      {
        return {
          ...state,
          app: {
            ...state.app,
            showLogin: false
          }
        };
      }
    case actionTypes.UPDATE_REVIEWS:
      {
        return {
          ...state,
          app: {
            ...state.app,
            reviews: action.payload
          }
        };
      }
    case actionTypes.SET_CURRENT_SERVICE:
      {
        return {
          ...state,
          currentService: {
            ...action.payload
          }
        };
      }
    default:
      return {
        ...state
      };
  }
}

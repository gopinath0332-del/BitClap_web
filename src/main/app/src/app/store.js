import {
  createStore,
  applyMiddleware,
  compose
} from "redux";
import promiseMiddleware from "redux-promise-middleware";
import thunk from 'redux-thunk';

import reducer from "./reducer";

const enhancers = compose(
  window.devToolsExtension ? window.devToolsExtension() : f => f
);
const middleware = applyMiddleware(promiseMiddleware());

const finalStore = compose(middleware, applyMiddleware(thunk), enhancers)(createStore);
// export default createStore(reducer, middleware);
export default finalStore(reducer);

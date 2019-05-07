import React from 'react';
import ReactDOM from 'react-dom';
import BitclapApp from "./app/App";
import * as serviceWorker from './serviceWorker';

ReactDOM.render(<BitclapApp />, document.getElementById("root"));

serviceWorker.unregister();

import React from 'react';
import ReactDOM from 'react-dom';
import './utils/i18n';
import './scss/global.scss';
import App from './screens/App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);

import React from 'react';
import ReactDOM from 'react-dom';
import './scss/styles.scss';
import './utils/i18n';
import App from './screens/App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);

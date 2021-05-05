import React from 'react';
import { tokenLocalStorageItem } from '@utils/apiClient';
import DetectLanguage from '@components/DetectLanguage';
import styles from '@scss/App.module.scss';
import Authentication from './Authentication';
import Dashboard from './Dashboard';

const App = () => {
  const isLoggedIn = !!localStorage.getItem(tokenLocalStorageItem);
  return (
    <div className={styles.app}>
     <DetectLanguage>
       {isLoggedIn ? <Dashboard /> : <Authentication />}
     </DetectLanguage>
    </div>
  );
};

export default App;

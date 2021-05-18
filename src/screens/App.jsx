import React from 'react';
import 'antd/dist/antd.css'; 
import { useSelector } from '../store';
import DetectLanguage from '../components/DetectLanguage';
import Authentication from './Authentication';
import Dashboard from './Dashboard';
import styles from '../scss/App.module.scss';


const App = () => {
  const { token } = useSelector((state) => state.user);
  return (
    <div className={styles.app}>
      <DetectLanguage>
        {token ? <Dashboard /> : <Authentication />}
      </DetectLanguage>
    </div>
  );
};

export default App;

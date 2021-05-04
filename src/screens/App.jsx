import React from 'react';
import DetectLanguage from '../components/DetectLanguage';
import Authentication from './Authentication';
import Dashboard from './Dashboard';

const App = () => {
  const isLoggedIn = false;
  return (
    <div>
     <DetectLanguage>
       {isLoggedIn ? <Dashboard /> : <Authentication />}
     </DetectLanguage>
    </div>
  );
};

export default App;

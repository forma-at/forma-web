import React from 'react';
import { useTranslation } from 'react-i18next';
import AuthBlock from '../../components/AuthBlock';
import AuthSchool from '../../components/DashBoard/AuthSchool';
import MainScreen from '../../components/DashBoard/MainScreen';

const Home = () => {
  const { t } = useTranslation();
  return (
    <MainScreen />
  );
};

export default Home;

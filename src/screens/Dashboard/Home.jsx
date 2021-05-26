import React from 'react';
import { useTranslation } from 'react-i18next';
import AuthBlock from '../../components/AuthBlock';
import AuthSchool from '../../components/DashBoard/AuthSchool';

const Home = () => {
  const { t } = useTranslation();
  return (
    <AuthSchool />
  );
};

export default Home;

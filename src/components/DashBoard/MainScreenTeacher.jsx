import React from 'react';
import { useTranslation } from 'react-i18next';
import { Layout, Menu } from 'antd';
import { TeamOutlined,
  TableOutlined,
  SettingOutlined,
  LogoutOutlined,
  UserOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import classes from './MainScreen.module.scss';
import flogo from '../../assets/images/logomini.png';
import DropDown from '../DropDown';

const MainScreenTeacher = ({ children }) => {
  const { t } = useTranslation();
  const { Header, Content, Sider } = Layout;

  return (
    <Layout className={classes.wholeLayout}>
      <Layout className={classes.MainContent}>
        <Header className={classes.Header}>
          <div className={classes.Header}>
            <img className={classes.f_mini_logo} src={flogo} alt="Forma Logo" />
            <div className={classes.headerText}>{t('general.forma')}</div>
          </div>
          <div className={classes.dropdownBox}><DropDown /></div>
        </Header>
        <Content>
          <div className={classes.Content}>
            { children }
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainScreenTeacher;

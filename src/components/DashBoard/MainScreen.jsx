import React from 'react';
import { useTranslation } from 'react-i18next';
import { Layout, Menu, Breadcrumb } from 'antd';
import classes from './MainScreen.module.scss';
import flogo from '../../assets/images/logomini.png';
import DropDown from '../DropDown';

const MainScreen = ({ children }) => {
  const { t } = useTranslation();
  const { Header, Content, Footer, Sider } = Layout;

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider className={classes.Sider}>
        <div className="logo" />
        <Menu theme="light" defaultSelectedKeys={['1']} mode="inline">
          <Menu.Item key="1">
            Option 1
          </Menu.Item>
          <Menu.Item key="2">
            Option 2
          </Menu.Item>
          <Menu.Item key="9">
            Files
          </Menu.Item>
        </Menu>
      </Sider>
      <Layout className={classes.MainContent}>
        <Header className={classes.Header}>
          <img className={classes.flogo} src={flogo} alt="Forma Logo" />
          <div className={classes.headerText}>{t('general.forma')}</div>
        </Header>
        <Content style={{ margin: '0 16px' }}>
          <div className={classes.Content}>
            <div className={classes.DataBox}>
              The Data goes here
            </div>
          </div>

        </Content>
        <Footer style={{ textAlign: 'center' }}>Forma-AT ©2021</Footer>
      </Layout>
    </Layout>
  );
};

export default MainScreen;

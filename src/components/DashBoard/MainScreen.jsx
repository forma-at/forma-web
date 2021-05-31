import React from 'react';
import { useTranslation } from 'react-i18next';
import { Layout, Menu, Breadcrumb } from 'antd';
import classes from './MainScreen.module.scss';
import flogo from '../../assets/images/logomini.png';
import DropDown from '../DropDown';
import ScheduleData from './ScheduleData';

const MainScreen = ({ children }) => {
  const { t } = useTranslation();
  const { Header, Content, Footer, Sider } = Layout;

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider className={classes.Sider}>
        <div className={classes.leftMenu}>
          <Menu defaultSelectedKeys={['1']} mode="inline">
            <Menu.Item className={classes.menuItem} key="1">
              {t('dashboard.school.schedule')}
            </Menu.Item>
            <Menu.Item className={classes.menuItem} key="2">
              {t('dashboard.school.teachers')}
            </Menu.Item>
            <Menu.Item className={classes.menuItem} key="9">
              {t('dashboard.settings')}
            </Menu.Item>
            <Menu.Item className={classes.menuItem} key="4">
              {t('dashboard.logout')}
            </Menu.Item>
          </Menu>
        </div>
      </Sider>
      <Layout className={classes.MainContent}>
        <Header className={classes.Header}>
          <img className={classes.flogo} src={flogo} alt="Forma Logo" />
          <div className={classes.headerText}>{t('general.forma')}</div>
        </Header>
        <Content style={{ margin: '0 16px' }}>
          <div className={classes.Content}>
            <div className={classes.DataBox}>
              <ScheduleData />
            </div>
          </div>

        </Content>
        <Footer style={{ textAlign: 'center' }}>Forma-AT ©2021</Footer>
      </Layout>
    </Layout>
  );
};

export default MainScreen;

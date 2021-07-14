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
  const { Header, Content, Footer, Sider } = Layout;

  return (
    <Layout className={classes.wholeLayout}>
      <Sider className={classes.Sider}>
        <div className={classes.leftMenu}>
          <UserOutlined className={classes.schoolIcon} />
          <div className={classes.leftMenuTextArea}>
            <div className={classes.leftMenuTextPrime}>
              FirstName Lastname
            </div>
            <div className={classes.leftMenuTextSecondary}>
              Teacher Account
            </div>
          </div>
          <Menu defaultSelectedKeys={['1']} mode="inline" className={classes.menuGroup}>
            <Link to="/home" className={classes.menuItem}>
              <TableOutlined className={classes.smallIcon} />
              {t('dashboard.teacher.schedule')}
            </Link>
            <Link to="/home/teachers" className={classes.menuItem} key="2">
              <TeamOutlined className={classes.smallIcon} />
              {t('dashboard.teacher.classes')}
            </Link>
            <Link to="/home/settings" className={classes.menuItem} key="9">
              <SettingOutlined className={classes.smallIcon} />
              {t('dashboard.teacher.skills')}
            </Link>
            <Link to="/home/settings" className={classes.menuItem} key="9">
              <SettingOutlined className={classes.smallIcon} />
              {t('dashboard.teacher.schools')}
            </Link>
            <Link to="/home/settings" className={classes.menuItem} key="9">
              <SettingOutlined className={classes.smallIcon} />
              {t('dashboard.settings')}
            </Link>
            <div className={classes.menuItem} key="4">
              <LogoutOutlined className={classes.smallIcon} />
              {t('dashboard.logout')}
            </div>
          </Menu>
        </div>
      </Sider>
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

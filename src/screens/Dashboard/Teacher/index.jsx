import React from 'react';
import { useTranslation } from 'react-i18next';
import { Layout, Menu } from 'antd';
import { BrowserRouter, Redirect, Route, Switch, Link } from 'react-router-dom';
import {
  TableOutlined,
  SettingOutlined,
  LogoutOutlined,
  UserOutlined } from '@ant-design/icons';
import classes from '../../../scss/App.module.scss';
import mainScreenClasses from '../../../scss/MainScreen.module.scss';
import flogo from '../../../assets/images/logomini.png';
import { useDispatch, useSelector, teacherActions, userActions } from '../../../store';
import Schedule from './Schedule';
import Schools from './Schools';
import Skills from './Skills';
import Settings from './Settings';
import Setup from './Setup';
import DropDown from '../../../components/DropDown';

const Teacher = () => {
  const { t } = useTranslation();
  const { Header, Sider } = Layout;
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const { isSetupFinished } = useSelector((state) => state.teacher);

  const logout = () => {
    dispatch(userActions.reset());
    dispatch(teacherActions.reset());
  };

  return (
    <div className={classes.container}>
      <BrowserRouter>
        {!isSetupFinished ? (
          <Layout className={mainScreenClasses.wholeLayout}>
            <Sider className={mainScreenClasses.Sider}>
              <div className={mainScreenClasses.leftMenu}>
                <div className={mainScreenClasses.dropdownBox}><DropDown /></div>
                <UserOutlined className={mainScreenClasses.schoolIcon} />
                <div className={mainScreenClasses.leftMenuTextArea}>
                  <div className={mainScreenClasses.leftMenuTextPrime}>
                    {user.firstName} {user.lastName}
                  </div>
                  <div className={mainScreenClasses.leftMenuTextSecondary}>
                    {t('dashboard.account.teacher')}
                  </div>
                </div>
                <Menu defaultSelectedKeys={['1']} mode="inline" className={mainScreenClasses.menuGroup}>
                  <Link to="/schedule" className={mainScreenClasses.menuItem}>
                    <TableOutlined className={mainScreenClasses.smallIcon} />
                    {t('dashboard.teacher.schedule')}
                  </Link>
                  <Link to="/skills" className={mainScreenClasses.menuItem} key="9">
                    <SettingOutlined className={mainScreenClasses.smallIcon} />
                    {t('dashboard.teacher.skills')}
                  </Link>
                  <Link to="/schools" className={mainScreenClasses.menuItem} key="9">
                    <SettingOutlined className={mainScreenClasses.smallIcon} />
                    {t('dashboard.teacher.schools')}
                  </Link>
                  <Link to="/settings" className={mainScreenClasses.menuItem} key="9">
                    <SettingOutlined className={mainScreenClasses.smallIcon} />
                    {t('dashboard.settings')}
                  </Link>
                  <div className={mainScreenClasses.menuItem} key="4" onClick={logout}>
                    <LogoutOutlined className={mainScreenClasses.smallIcon} />
                    {t('dashboard.logout')}
                  </div>
                </Menu>
              </div>
            </Sider>
            <Layout className={mainScreenClasses.MainContent}>
              <Header className={mainScreenClasses.Header}>
                <div className={mainScreenClasses.Header}>
                  <Link to="/schedule">
                    <img className={mainScreenClasses.f_mini_logo} src={flogo} alt="Forma Logo" />
                  </Link>
                  <div className={mainScreenClasses.headerText}>{t('general.forma')}</div>
                </div>
              </Header>
              <Switch>
                <Route exact path="/schedule" component={Schedule} />
                <Route exact path="/schools" component={Schools} />
                <Route exact path="/skills" component={Skills} />
                <Route exact path="/settings" component={Settings} />
                <Route path="*" render={() => <Redirect to="/schedule" />} />
              </Switch>
            </Layout>
          </Layout>
        ) : (
          <Switch>
            <Route exact path="/setup" component={Setup} />
            <Route path="*" render={() => <Redirect to="/setup" />} />
          </Switch>
        )}
      </BrowserRouter>
    </div>
  );
};

export default Teacher;

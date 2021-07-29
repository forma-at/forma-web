import React from 'react';
import { useTranslation } from 'react-i18next';
import { BrowserRouter, Redirect, Route, Switch, Link } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import { TeamOutlined,
  TableOutlined,
  SettingOutlined,
  LogoutOutlined,
  BankOutlined } from '@ant-design/icons';
import classes from '../../../scss/App.module.scss';
import mainScreenClasses from '../../../components/DashBoard/MainScreen.module.scss';
import { useDispatch, useSelector, schoolActions, userActions } from '../../../store';
import flogo from '../../../assets/images/logomini.png';
import Schedule from './Schedule';
import Teachers from './Teachers';
import Settings from './Settings';
import Setup from './Setup';
import DropDown from '../../../components/DropDown';

const School = () => {
  const { t } = useTranslation();
  const { Header, Sider } = Layout;
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const { isSetupFinished } = useSelector((state) => state.school);

  const logout = () => {
    dispatch(userActions.reset());
    dispatch(schoolActions.reset());
  };

  return (
    <div className={classes.container}>
      <BrowserRouter>
        {!isSetupFinished ? (
          <Layout className={mainScreenClasses.wholeLayout}>
            <Sider className={mainScreenClasses.Sider}>
              <div className={mainScreenClasses.leftMenu}>
                <div className={mainScreenClasses.dropdownBox}><DropDown /></div>
                <BankOutlined className={mainScreenClasses.schoolIcon} />
                <div className={mainScreenClasses.leftMenuTextArea}>
                  <div className={mainScreenClasses.leftMenuTextPrime}>
                    {user.firstName} {user.lastName}
                  </div>
                  <div className={mainScreenClasses.leftMenuTextSecondary}>
                    {t('dashboard.account.school')}
                  </div>
                </div>
                <Menu defaultSelectedKeys={['1']} mode="inline" className={mainScreenClasses.menuGroup}>
                  <Link to="/schedule" className={mainScreenClasses.menuItem}>
                    <TableOutlined className={mainScreenClasses.smallIcon} />
                    {t('dashboard.school.schedule')}
                  </Link>
                  <Link to="/teachers" className={mainScreenClasses.menuItem} key="9">
                    <TeamOutlined className={mainScreenClasses.smallIcon} />
                    {t('dashboard.school.teachers')}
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
                <Route exact path="/teachers" component={Teachers} />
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

export default School;

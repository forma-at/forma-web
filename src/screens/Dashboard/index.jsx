import React, { useEffect } from 'react';
import { BrowserRouter, Link, Redirect, Route, Switch } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Layout } from 'antd';
import {
  BankOutlined,
  UserOutlined,
  ScheduleOutlined,
  TeamOutlined,
  ReconciliationOutlined,
  SettingOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import api from '../../api';
import { useDispatch, useSelector, userActions, membershipsActions } from '../../store';
import { LanguageSelector, Logo } from '../../components';
import Schedule from './Schedule/Schedule';
import Schools from './Schools/Schools';
import Settings from './Settings/Settings';
import Setup from './Setup/Setup';
import Skills from './Skills/Skills';
import Teachers from './Teachers/Teachers';
import styles from '../../scss/Dashboard.module.scss';

const Dashboard = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user, school, teacher } = useSelector((state) => state.user);
  const { isSetupFinished, isSchoolAccount, isTeacherAccount } = useSelector((state) => state.user);

  useEffect(() => {
    if (isSetupFinished && isSchoolAccount) {
      api.getSchoolTeachers(school.id).then((response) => {
        dispatch(membershipsActions.set({ memberships: response.data.teachers }));
      });
    }
  }, [isSetupFinished, isSchoolAccount, school?.id]);

  useEffect(() => {
    if (isSetupFinished && isTeacherAccount) {
      api.getTeacherSchools(teacher.id).then((response) => {
        dispatch(membershipsActions.set({ memberships: response.data.schools }));
      });
    }
  }, [isSetupFinished, isTeacherAccount, teacher?.id]);

  const logout = () => {
    dispatch(userActions.reset());
    dispatch(membershipsActions.reset());
  };

  return (
    <div className={styles.dashboard}>
      <BrowserRouter>
        {isSetupFinished ? (
          <Layout className={styles.dashboardContainer}>
            <Layout.Sider className={styles.dashboardSidebar}>
              <LanguageSelector className={styles.languageSelector} />
              {isSchoolAccount && (
                <BankOutlined className={styles.accountIcon} />
              )}
              {isTeacherAccount && (
                <UserOutlined className={styles.accountIcon} />
              )}
              <div className={styles.userName}>
                {user.firstName} {user.lastName}
              </div>
              <div className={styles.accountType}>
                {isSchoolAccount && t('sidebar.schoolAccount')}
                {isTeacherAccount && t('sidebar.teacherAccount')}
              </div>
              <nav className={styles.navigation}>
                <Link to="/schedule" className={styles.navigationItem}>
                  <ScheduleOutlined className={styles.navigationIcon} />
                  {t('sidebar.schedule')}
                </Link>
                {isSchoolAccount && (
                  <Link to="/teachers" className={styles.navigationItem}>
                    <TeamOutlined className={styles.navigationIcon} />
                    {t('sidebar.teachers')}
                  </Link>
                )}
                {isTeacherAccount && (
                  <Link to="/skills" className={styles.navigationItem}>
                    <ReconciliationOutlined className={styles.navigationIcon} />
                    {t('sidebar.skills')}
                  </Link>
                )}
                {isTeacherAccount && (
                  <Link to="/schools" className={styles.navigationItem}>
                    <BankOutlined className={styles.navigationIcon} />
                    {t('sidebar.schools')}
                  </Link>
                )}
                <Link to="/settings" className={styles.navigationItem}>
                  <SettingOutlined className={styles.navigationIcon} />
                  {t('sidebar.settings')}
                </Link>
                <div className={styles.navigationItem} onClick={logout}>
                  <LogoutOutlined className={styles.navigationIcon} />
                  {t('sidebar.logout')}
                </div>
              </nav>
            </Layout.Sider>
            <Layout className={styles.dashboardContent}>
              <Layout.Header className={styles.dashboardHeader}>
                <Link to="/schedule">
                  <Logo small />
                </Link>
                <div className={styles.headerText}>{t('general.forma')}</div>
              </Layout.Header>
              {isSchoolAccount && (
                <Switch>
                  <Route exact path="/schedule" component={Schedule} />
                  <Route exact path="/teachers" component={Teachers} />
                  <Route exact path="/settings" component={Settings} />
                  <Route path="*" render={() => <Redirect to="/schedule" />} />
                </Switch>
              )}
              {isTeacherAccount && (
                <Switch>
                  <Route exact path="/schedule" component={Schedule} />
                  <Route exact path="/schools" component={Schools} />
                  <Route exact path="/skills" component={Skills} />
                  <Route exact path="/settings" component={Settings} />
                  <Route path="*" render={() => <Redirect to="/schedule" />} />
                </Switch>
              )}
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

export default Dashboard;

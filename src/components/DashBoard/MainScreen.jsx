import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Layout, Menu, Breadcrumb, Button } from 'antd';
import { TeamOutlined,
  TableOutlined,
  SettingOutlined,
  LogoutOutlined,
  UserOutlined,
  PlusOutlined } from '@ant-design/icons';
import classes from './MainScreen.module.scss';
import flogo from '../../assets/images/logomini.png';
import DropDown from '../DropDown';
import NewClass from './NewClass/NewClass';
import ScheduleData from './ScheduleData';
import BasicModal from '../Modals/BasicModal';

const MainScreen = ({ children }) => {
  const { t } = useTranslation();
  const [show, setShow] = useState(false);
  const { Header, Content, Footer, Sider } = Layout;

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider className={classes.Sider}>
        <div className={classes.leftMenu}>
          <UserOutlined className={classes.schoolIcon} />
          <div className={classes.leftMenuTextArea}>
            <div className={classes.leftMenuTextPrime}>
              FirstName Lastname
            </div>
            <div className={classes.leftMenuTextSecondary}>
              School's Name
            </div>
          </div>
          <Menu defaultSelectedKeys={['1']} mode="inline" className={classes.menuGroup}>
            <Menu.Item className={classes.menuItem} key="1">
              <TableOutlined />
              {t('dashboard.school.schedule')}
            </Menu.Item>
            <Menu.Item className={classes.menuItem} key="2">
              <TeamOutlined />
              {t('dashboard.school.teachers')}
            </Menu.Item>
            <Menu.Item className={classes.menuItem} key="9">
              <SettingOutlined />
              {t('dashboard.settings')}
            </Menu.Item>
            <Menu.Item className={classes.menuItem} key="4">
              <LogoutOutlined />
              {t('dashboard.logout')}
            </Menu.Item>
          </Menu>
        </div>
      </Sider>
      <Layout className={classes.MainContent}>
        <Header className={classes.Header}>
          <div className={classes.Header}>
            <img className={classes.flogo} src={flogo} alt="Forma Logo" />
            <div className={classes.headerText}>{t('general.forma')}</div>
          </div>
          <div className={classes.dropdownBox}><DropDown /></div>
        </Header>
        <Content style={{ margin: '0 16px' }}>
          <div className={classes.Content}>
            <BasicModal onClose={() => setShow(false)} show={show}><NewClass /></BasicModal>
            <div className={classes.DataBox}>
              <div className={classes.newClassHeader}>
                <div className={classes.leftMenuTextPrime}>{t('dashboard.school.schedule')}</div>
                <Button
                  type="ghost"
                  onClick={() => setShow(true)}
                  icon={<PlusOutlined />}
                  className={classes.newClassButton}
                >Create a new Class
                </Button>
              </div>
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

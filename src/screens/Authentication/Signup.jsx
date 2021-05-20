import React from 'react';
import { useTranslation } from 'react-i18next';
import { Form, Input, Switch } from 'antd';
import { UserOutlined, LockOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import AuthButton from '../../components/AuthButton';
import AuthBlock from '../../components/AuthBlock';
import classes from '../../components/AuthBlock.module.scss';

const Signup = () => {
  const { t } = useTranslation();
  function onChange(checked) {
  }
  return (
    <AuthBlock>
      <div className={classes.authElementsBlock}>
        <div className={classes.primaryWithSecondary}>
          <p className={classes.primaryText}> {t('auth.signup')} </p>{' '}
        </div>
        <Form
          name="normal_login"
          className="login-form"
          initialValues={{
            remember: true,
          }}
        >
          <Form.Item
            name={t('auth.username')}
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input prefix={<UserOutlined className="site-form-item-icon" />} placeholder={t('auth.username')} />{' '}
          </Form.Item>{' '}
          <Form.Item
            name={t('auth.fname')}
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input prefix={<UserOutlined className="site-form-item-icon" />} placeholder={t('auth.fname')} />{' '}
          </Form.Item>{' '}
          <Form.Item
            name={t('auth.lname')}
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input prefix={<UserOutlined className="site-form-item-icon" />} placeholder={t('auth.lname')} />{' '}
          </Form.Item>{' '}
          <Form.Item
            name={t('auth.password')}
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined className="site-form-item-icon" />}
              type="password"
              placeholder={t('auth.password')}
              iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
            />{' '}
          </Form.Item>{' '}
          <Form.Item
            name={t('auth.confPassword')}
            rules={[
              {
                required: true,
              },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined className="site-form-item-icon" />}
              type="password"
              placeholder={t('auth.confPassword')}
              iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
            />
          </Form.Item>
          <Form.Item>
            <div className={classes.teacherOrSchoolCheck}>
              <div className={classes.secondaryTextAuth}>{t('auth.teacher')}</div>
              <Switch className={classes.switchForma} defaultChecked onChange={onChange} />
              <div className={classes.secondaryTextAuth}>{t('auth.school')}</div>
            </div>
          </Form.Item>
          <Form.Item>
            <AuthButton>{t('auth.continue')}</AuthButton>
          </Form.Item>
        </Form>
        <Link className={classes.secondaryTextAuthButton} to="/signin"> {t('auth.goBack')} </Link>
      </div>
    </AuthBlock>
  );
};

export default Signup;

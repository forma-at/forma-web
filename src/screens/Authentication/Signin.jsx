import React from 'react';
import { useTranslation } from 'react-i18next';
import { Form, Input, Checkbox } from 'antd';
import { UserOutlined, LockOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import AuthButton from '../../components/AuthButton';
import AuthBlock from '../../components/AuthBlock';
import classes from '../../components/AuthBlock.module.scss';

const Signin = () => {
  const { t } = useTranslation();
  return (
    <AuthBlock>
      <div className={classes.authElementsBlock}>
        <div className={classes.primaryWithSecondary}>
          <p className={classes.primaryText}> {t('auth.signin')} </p>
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
                message: 'Please input your Username!',
              },
            ]}
          >
            <Input prefix={<UserOutlined className="site-form-item-icon" />} placeholder={t('auth.username')} />{' '}
          </Form.Item>
          <Form.Item
            name={t('auth.password')}
            rules={[
              {
                required: true,
                message: 'Please input your Password!',
              },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined className="site-form-item-icon" />}
              type="password"
              placeholder={t('auth.password')}
              iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
            />
          </Form.Item>
          <Form.Item>
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox className={classes.secondaryTextAuth}> {t('auth.rememberMe')} </Checkbox>
            </Form.Item>
          </Form.Item>
          <Form.Item>
            <AuthButton>{t('auth.login')}</AuthButton>
          </Form.Item>
          <Link className={classes.secondaryTextAuthButton} to="/password/forgot">
            {t('auth.forgotPassword')}
          </Link>
        </Form>
      </div>
      <Link className={classes.secondaryTextAuthButton} to="/signup"> {t('auth.signupSwitch')} </Link>
    </AuthBlock>
  );
};

export default Signin;

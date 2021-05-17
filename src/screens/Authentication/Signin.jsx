import React from 'react';
import { useTranslation } from 'react-i18next';
import classes from '../../components/AuthBlock.module.scss'
import AuthBlock from '../../components/AuthBlock';
import { Form, Input, Button, Checkbox } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';




const Signin = () => {
  const { t } = useTranslation();
  return (
    <AuthBlock>
      <div className={classes.signinTypeBlock}>
        <div className={classes.primaryWithSecondary}>
          <p className={classes.resetText}> {t("auth.signin")} </p>{" "}
        </div>

        <Form
          name="normal_login"
          className="login-form"
          initialValues={{
            remember: true,
          }}
        >
          <Form.Item
            name={t("auth.username")}
            rules={[
              {
                required: true,
                message: "Please input your Username!",
              },
            ]}
          >
            <Input prefix={<UserOutlined className="site-form-item-icon" />} placeholder={t("auth.username")} />{" "}
          </Form.Item>{" "}
          <Form.Item
            name={t("auth.password")}
            rules={[
              {
                required: true,
                message: "Please input your Password!",
              },
            ]}
          >
            <Input prefix={<LockOutlined className="site-form-item-icon" />} type="password" placeholder={t("auth.password")} />{" "}
          </Form.Item>{" "}
          <Form.Item>
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox> {t("auth.rememberMe")} </Checkbox>{" "}
            </Form.Item>{" "}
          </Form.Item>
          <Form.Item>
            <Button className={classes.Button} type="primary" shape="round" size="large">
              {" "}
              {t("auth.login")}{" "}
            </Button>
          </Form.Item>{" "}
          <a className="login-form-forgot" href="">
            {" "}
            {t("auth.forgotPassword")}{" "}
          </a>{" "}
        </Form>
      </div>{" "}
      <a className={classes.secondaryTextAuth}> {t("auth.signinSwitch")} </a>{" "}
    </AuthBlock>
  );
};


  

export default Signin;

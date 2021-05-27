import React from 'react';
import { useTranslation } from 'react-i18next';
import { Select, Input } from 'antd';
import classes from './AuthBlock.module.scss';
import { Button, Form } from '../components';

const SignUpPrime = () => {
  const { t } = useTranslation();
  const { Option } = Select;
  const { TextArea } = Input;

  return (
    <div className={classes.authElementsBlock}>
      <div>
        <p className={classes.primaryText}>{t('auth.field.school')} {t('auth.signup')} </p>{' '}
      </div>
      <Form>
        <Input.Group compact style={{ margin: '20px' }}>
          <Input style={{ width: '60%' }} placeholder="ADDRESS" />
          <Input style={{ width: '40%' }} placeholder="ZIP" />
        </Input.Group>
        <Select placeholder="CITY" style={{ margin: '20px', width: '100%' }}>
          <Option value="HELSINKI">Helsinki</Option>
          <Option value="ESPOO">Espoo</Option>
          <Option value="VANTAA">Vantaa</Option>
        </Select>
        <Input style={{ margin: '20px', width: '100%' }} placeholder={t('general.phonenumber')} />
        <TextArea rows={4} style={{ margin: '20px' }} placeholder={t('auth.field.description')} />
        <div>
          <Button type="primary" title={t('auth.signup')} />
          <Button type="ghost" title={t('general.cancel')} />
        </div>
      </Form>

    </div>
  );
};

export default SignUpPrime;

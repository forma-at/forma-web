import React from 'react';
import { useTranslation } from 'react-i18next';
import { Select, Input } from 'antd';
import { Button, Form } from '../../../components';
import { useDispatch, schoolActions, userActions } from '../../../store';
import styles from '../../../scss/AuthBlock.module.scss';

const SetupSchoolForm = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { Option } = Select;
  const { TextArea } = Input;

  const logout = () => {
    dispatch(userActions.reset());
    dispatch(schoolActions.reset());
  };

  return (
    <Form>
      <div className={styles.authElementsBlock2}>
        <Input.Group compact style={{ margin: '20px' }}>
          <Input style={{ width: '60%' }} placeholder="ADDRESS" />
          <Input style={{ width: '40%' }} placeholder="ZIP" />
        </Input.Group>
        <Select placeholder="CITY" style={{ margin: '20px', width: '100%' }}>
          <Option value="HELSINKI">Helsinki</Option>
          <Option value="ESPOO">Espoo</Option>
          <Option value="VANTAA">Vantaa</Option>
        </Select>
        <TextArea rows={18} style={{ margin: '20px' }} placeholder={t('form.school.description.field')} />
      </div>
      <div>
        <Button type="primary" title={t('setup.continue')} />
        <Button type="ghost" title={t('setup.cancel')} onClick={logout} />
      </div>
    </Form>
  );
};

export default SetupSchoolForm;

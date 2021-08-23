import React from 'react';
import { useTranslation } from 'react-i18next';
import { Select, Input } from 'antd';
import { Button, Form } from '../../../components';
import { useDispatch, schoolActions, userActions } from '../../../store';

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
      <Input.Group compact style={{ margin: '20px 0' }}>
        <Input style={{ width: '60%' }} placeholder="ADDRESS" />
        <Input style={{ width: '40%' }} placeholder="ZIP" />
      </Input.Group>
      <Select placeholder="CITY" style={{ width: '100%' }}>
        <Option value="HELSINKI">Helsinki</Option>
        <Option value="ESPOO">Espoo</Option>
        <Option value="VANTAA">Vantaa</Option>
      </Select>
      <TextArea rows={18} style={{ margin: '20px 0' }} placeholder={t('form.school.description.field')} />
      <Button type="primary" title={t('setup.continue')} />
      <Button type="ghost" title={t('setup.cancel')} onClick={logout} />
    </Form>
  );
};

export default SetupSchoolForm;

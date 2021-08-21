import React from 'react';
import { useTranslation } from 'react-i18next';
import { Divider, Select, Calendar, TimePicker, Input } from 'antd';
import Form from '../../../components/Form/Form';
import Button from '../../../components/Button/Button';
import classes from './NewClass.module.scss';

const NewClass = () => {
  const onPanelChange = (value, mode) => {
  };
  const { t } = useTranslation();
  const { TextArea } = Input;
  const { Option } = Select;
  return (
    <div className={classes.mainBlock}>
      <div className={classes.textPrimary}>{t('dashboard.newClass.title')}</div>
      <Divider className={classes.Divider} />
      <div className={classes.rowElement}>
        <div className={classes.columnElement}>
          <div className={classes.textSecondary}>
            {t('dashboard.newClass.subject')}
          </div>
          <Select defaultValue={t('dashboard.newClass.chooseSubject')} className={classes.Select}>
            <Option value="jack">Jack</Option>
            <Option value="lucy">Lucy</Option>
            <Option value="disabled" disabled>
              Disabled
            </Option>
            <Option value="Yiminghe">yiminghe</Option>
          </Select>
        </div>
        <div className={classes.columnElement}>
          <div className={classes.textSecondary}>
            {t('dashboard.newClass.class')}
          </div>
          <Select defaultValue={t('dashboard.newClass.chooseClass')} className={classes.Select}>
            <Option value="jack">Jack</Option>
            <Option value="lucy">Lucy</Option>
            <Option value="disabled" disabled>
              Disabled
            </Option>
            <Option value="Yiminghe">yiminghe</Option>
          </Select>
        </div>
      </div>
      <Divider className={classes.Divider} />
      <div className={classes.rowElement}>
        <div className={classes.columnElement}>
          <div className={classes.textSecondary}>
            {t('dashboard.newClass.date')}
          </div>
          <div className={classes.calendarSmall}>
            <Calendar fullscreen={false} onPanelChange={onPanelChange} />
          </div>
        </div>
        <div className={classes.columnElement}>
          <div className={classes.textSecondary}>
            {t('dashboard.newClass.time')}
          </div>
          <TimePicker.RangePicker className={classes.SelectTime} />
          <div className={classes.textSecondary}>
            {t('dashboard.newClass.description')}
          </div>
          <TextArea className={classes.textField} placeholder={t('dashboard.schoolDescription')} />
          <Form><Button type="primary" title="Create a New Class" /></Form>
        </div>
      </div>
    </div>
  );
};

export default NewClass;

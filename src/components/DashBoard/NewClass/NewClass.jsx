import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Divider, Select, Calendar, TimePicker, Input } from 'antd';
import { lang } from 'moment';
import Form from '../../../components/Form/Form';
import Button from '../../../components/Button/Button';
import classes from './NewClass.module.scss';

//Divider is used only for a while, will make our own.
//Ask Andreas about the list for selector

const NewClass = () => {
  function onPanelChange(value, mode) {
    console.log(value, mode);
  }
  const { t } = useTranslation();
  const { TextArea } = Input;
  const { Option } = Select;
  return (
    <div className={classes.mainBlock}>
      <div className={classes.textPrimary}>Create a new class</div>
      <Divider className={classes.Divider} />
      <div className={classes.rowElement}>
        <div className={classes.columnElement}>
          <div className={classes.textSecondary}>
            Subject
          </div>
          <Select defaultValue="Choose Subject" className={classes.Select}>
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
            Class
          </div>
          <Select defaultValue="Choose class" className={classes.Select}>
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
            Date
          </div>
          <div className={classes.calendarSmall}>
            <Calendar fullscreen={false} onPanelChange={onPanelChange} />
          </div>
        </div>
        <div className={classes.columnElement}>
          <div className={classes.textSecondary}>
            Time
          </div>
          <TimePicker.RangePicker className={classes.SelectTime} />
          <div className={classes.textSecondary}>
            Add Class Description
          </div>
          <TextArea className={classes.textField} placeholder={t('auth.field.description')} />
          <Form><Button type="primary" title="Create a New Class" /></Form>
        </div>
      </div>
    </div>
  );
};

export default NewClass;

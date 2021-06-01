import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Divider, Select } from 'antd';
import classes from './NewClass.module.scss';

//Divider is used only for a while, will make our own.
//Ask Andreas about the list for selector

const NewClass = () => {
  const { t } = useTranslation();
  const { Option } = Select;
  return (
    <div className={classes.mainBlock}>
      <div className={classes.textPrimary}>Create a new class</div>
      <Divider className={classes.Divider} />
      <div className={classes.subjectAndClass}>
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
    </div>
  );
};

export default NewClass;

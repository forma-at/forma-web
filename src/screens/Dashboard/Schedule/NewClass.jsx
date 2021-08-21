import React from 'react';
import { useTranslation } from 'react-i18next';
import { Divider, Select, Calendar, TimePicker, Input } from 'antd';
import Form from '../../../components/Form/Form';
import Button from '../../../components/Button/Button';
import styles from '../../../scss/NewClass.module.scss';

const NewClass = () => {
  const { t } = useTranslation();
  const { TextArea } = Input;
  const { Option } = Select;

  const onPanelChange = (value, mode) => {};

  return (
    <div className={styles.mainBlock}>
      <h2 className={styles.textPrimary}>{t('schedule.newClass')}</h2>
      <Divider className={styles.Divider} />
      <div className={styles.rowElement}>
        <div className={styles.columnElement}>
          <p className={styles.textSecondary}>{t('schedule.subject')}</p>
          <Select defaultValue={t('schedule.chooseSubject')} className={styles.Select}>
            <Option value="jack">Jack</Option>
            <Option value="lucy">Lucy</Option>
            <Option value="disabled" disabled>
              Disabled
            </Option>
            <Option value="Yiminghe">yiminghe</Option>
          </Select>
        </div>
        <div className={styles.columnElement}>
          <p className={styles.textSecondary}>{t('schedule.class')}</p>
          <Select defaultValue={t('schedule.chooseClass')} className={styles.Select}>
            <Option value="jack">Jack</Option>
            <Option value="lucy">Lucy</Option>
            <Option value="disabled" disabled>
              Disabled
            </Option>
            <Option value="Yiminghe">yiminghe</Option>
          </Select>
        </div>
      </div>
      <Divider className={styles.Divider} />
      <div className={styles.rowElement}>
        <div className={styles.columnElement}>
          <p className={styles.textSecondary}>{t('schedule.date')}</p>
          <div className={styles.calendarSmall}>
            <Calendar fullscreen={false} onPanelChange={onPanelChange} />
          </div>
        </div>
        <div className={styles.columnElement}>
          <p className={styles.textSecondary}>{t('schedule.time')}</p>
          <TimePicker.RangePicker className={styles.SelectTime} />
          <p className={styles.textSecondary}>{t('schedule.description')}</p>
          <TextArea className={styles.textField} placeholder={t('schedule.addDescription')} />
          <Form><Button type="primary" title={t('schedule.newClass')} /></Form>
        </div>
      </div>
    </div>
  );
};

export default NewClass;

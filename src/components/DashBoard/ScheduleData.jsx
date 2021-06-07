import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Badge, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import classes from './ScheduleData.module.scss';
import BasicModal from '../Modals/BasicModal';
import NewClass from '../DashBoard/NewClass/NewClass';

function getListData(value) {
  let listData;
  switch (value.date()) {
  case 8:
    listData = [
      { type: 'warning', content: 'This is warning event.' },
      { type: 'success', content: 'This is usual event.' },
    ];
    break;
  case 10:
    listData = [
      { type: 'warning', content: 'This is warning event.' },
      { type: 'success', content: 'This is usual event.' },
      { type: 'error', content: 'This is error event.' },
    ];
    break;
  case 15:
    listData = [
      { type: 'warning', content: 'This is warning event' },
      { type: 'success', content: 'This is very long usual event。。....' },
      { type: 'error', content: 'This is error event 1.' },
      { type: 'error', content: 'This is error event 2.' },
      { type: 'error', content: 'This is error event 3.' },
      { type: 'error', content: 'This is error event 4.' },
    ];
    break;
  default:
  }
  return listData || [];
}

function dateCellRender(value) {
  const listData = getListData(value);
  return (
    <ul className="events">
      {listData.map((item) => (
        <li key={item.content}>
          <Badge status={item.type} text={item.content} />
        </li>
      ))}
    </ul>
  );
}

function getMonthData(value) {
  if (value.month() === 8) {
    return 1394;
  }
}

function monthCellRender(value) {
  const num = getMonthData(value);
  return num ? (
    <div className="notes-month">
      <section>{num}</section>
      <span>Backlog number</span>
    </div>
  ) : null;
}

const ScheduleData = () => {
  const [show, setShow] = useState(false);
  const { t } = useTranslation();

  return (
    <div>
      <BasicModal onClose={() => setShow(false)} show={show}><NewClass /></BasicModal>
      <div className={classes.DataBox}>
        <div className={classes.newClassHeader}>
          <div className={classes.leftMenuTextPrime}>{t('dashboard.school.schedule')}</div>
          <Button
            type="ghost"
            onClick={() => setShow(true)}
            icon={<PlusOutlined />}
            className={classes.newClassButton}
          >Create a new Class
          </Button>
        </div>
        <Calendar dateCellRender={dateCellRender} monthCellRender={monthCellRender} className={classes.Calendar} />
      </div>
    </div>
  );
};

export default ScheduleData;

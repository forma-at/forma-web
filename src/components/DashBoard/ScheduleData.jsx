import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Badge, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import classes from '../../scss/ScheduleData.module.scss';
import BasicModal from '../Modals/BasicModal';
import NewClass from '../DashBoard/NewClass/NewClass';

const getListData = (value) => {
  let listData;
  switch (value.date()) {
    case 8:
      listData = [
        { type: 'warning', content: 'Matematiikka 6B' },
        { type: 'success', content: 'Fysiikka 7A' },
      ];
      break;
    case 10:
      listData = [
        { type: 'warning', content: 'Englanti 8A' },
        { type: 'success', content: 'Historia 3 13' },
        { type: 'error', content: 'Liikunta 9A' },
      ];
      break;
    case 15:
      listData = [
        { type: 'warning', content: 'Suomi 7A' },
        { type: 'success', content: 'Psykologia 3 11' },
        { type: 'error', content: 'Filosofia 2 12' },
        { type: 'error', content: 'Matematiikka 7 12' },
      ];
      break;
    default:
  }
  return listData || [];
};

const dateCellRender = (value) => {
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
};

const getMonthData = (value) => {
  if (value.month() === 8) {
    return 1394;
  }
};

const monthCellRender = (value) => {
  const num = getMonthData(value);
  return num ? (
    <div className="notes-month">
      <section>{num}</section>
      <span>Backlog number</span>
    </div>
  ) : null;
};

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
          >{t('dashboard.newClass.title')}
          </Button>
        </div>
        <Calendar dateCellRender={dateCellRender} monthCellRender={monthCellRender} className={classes.Calendar} />
      </div>
    </div>
  );
};

export default ScheduleData;

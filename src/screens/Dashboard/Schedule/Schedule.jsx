import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Badge, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useSelector } from '../../../store';
import { UserType } from '../../../types/User';
import BasicModal from '../../../components/Modals/BasicModal';
import NewClass from './NewClass';
import styles from '../../../scss/ScheduleData.module.scss';

const Schedule = () => {
  const { t } = useTranslation();
  const { user } = useSelector((state) => state.user);
  const [show, setShow] = useState(false);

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

  return (
    <div>
      <BasicModal onClose={() => setShow(false)} show={show}><NewClass /></BasicModal>
      <div className={styles.DataBox}>
        <div className={styles.newClassHeader}>
          <h1 className={styles.leftMenuTextPrime}>{t('schedule.title')}</h1>
          {user.type === UserType.school && (
            <Button
              type="ghost"
              onClick={() => setShow(true)}
              icon={<PlusOutlined />}
              className={styles.newClassButton}
            >
              {t('schedule.newClass')}
            </Button>
          )}
        </div>
        <Calendar dateCellRender={dateCellRender} monthCellRender={monthCellRender} className={styles.Calendar} />
      </div>
    </div>
  );
};

export default Schedule;

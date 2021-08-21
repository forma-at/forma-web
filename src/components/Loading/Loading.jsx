import React from 'react';
import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import flogo from '../../assets/images/logomini.png';
import styles from './Loading.module.scss';

const Loading = () => {
  const { t } = useTranslation();
  return (
    <div className={styles.loadingForma}>
      <p>{t('general.loading')}</p>
      <div className={styles.spinnerFormaContainer}>
        <Spin className={styles.spinnerForma} indicator={<LoadingOutlined style={{ fontSize: 180 }} spin />} />
        <img className={styles.spinnerlogo} src={flogo} alt={t('general.logo')} />
      </div>
    </div>
  );
};

export default Loading;

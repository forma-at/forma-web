import React from 'react';
import { useTranslation } from 'react-i18next';
import classnames from 'classnames';
import logo from '../../assets/images/logo.png';
import styles from './Logo.module.scss';

const Logo = ({ small, large }) => {
  const { t } = useTranslation();
  return (
    <img
      src={logo}
      alt={t('general.logo')}
      className={classnames(small && styles.logoSmall, large && styles.logoLarge)}
    />
  );
};

export default Logo;

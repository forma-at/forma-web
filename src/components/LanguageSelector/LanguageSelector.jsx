import React from 'react';
import { Menu, Dropdown } from 'antd';
import { useTranslation } from 'react-i18next';
import { DownOutlined } from '@ant-design/icons';
import classnames from 'classnames';
import styles from './LanguageSelector.module.scss';

const LanguageSelector = ({ className }) => {
  const { t, i18n } = useTranslation();

  const menu = (
    <Menu>
      <Menu.Item key="0">
        <div onClick={() => i18n.changeLanguage('en')}>
          {t('general.languages.en')}
        </div>
      </Menu.Item>
      <Menu.Item key="1">
        <div onClick={() => i18n.changeLanguage('fi')}>
          {t('general.languages.fi')}
        </div>
      </Menu.Item>
    </Menu>
  );

  return (
    <Dropdown className={classnames(styles.languageSelector, className)} overlay={menu} trigger={['click']}>
      <div className="ant-dropdown-link" onClick={(e) => e.preventDefault()}>
        {t('general.languages.language')} <DownOutlined />
      </div>
    </Dropdown>
  );
};

export default LanguageSelector;

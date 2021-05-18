import { useTranslation } from 'react-i18next';
import { supportedLanguages } from '../utils/i18n';
import { Menu, Dropdown } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import classes from './AuthBlock.module.scss';

const DropDown = () => {

  const { t, i18n } = useTranslation();

  const menu = (
    <Menu>
      <Menu.Item key="0">
        <a onClick={() => i18n.changeLanguage('en')}>
          {t("general.en")}
        </a>
      </Menu.Item>
      <Menu.Item key="1">
        <a onClick={() => i18n.changeLanguage('fi')}>
          {t("general.fi")}
        </a>
      </Menu.Item>
    </Menu>
  );

  return(
    <Dropdown className={classes.langDrop} overlay={menu} trigger={['click']}>
      <a className="ant-dropdown-link" onClick={e => e.preventDefault()}>
        {t("general.lang")} <DownOutlined />
      </a>
    </Dropdown>
  );


};

export default DropDown;
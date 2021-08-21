import React from 'react';
import { useTranslation } from 'react-i18next';
import { Select, Input } from 'antd';
import classes from '../../../scss/AuthBlock.module.scss';
import mainScreenClasses from '../../../scss/MainScreen.module.scss';
import flogo from '../../../assets/images/logomini.png';
import { Button, Form } from '../../../components';
import { useDispatch, schoolActions, userActions } from '../../../store';

const SchoolSetup = () => {
  const { t } = useTranslation();
  const { Option } = Select;
  const { TextArea } = Input;
  const dispatch = useDispatch();

  const logout = () => {
    dispatch(userActions.reset());
    dispatch(schoolActions.reset());
  };

  return (
    <div className={classes.setup}>
      <div className={classes.mainblockWhite}>
        <div className={classes.authElementsBlock}>
          <div>
            <img className={mainScreenClasses.f_mini_logo} src={flogo} alt={t('general.logo')} />
            <p className={classes.primaryText}>{t('setup.schoolSetup')}</p>{' '}
          </div>
          <div>
            <Form>
              <div className={classes.authElementsBlock}>
                <Input.Group compact style={{ margin: '20px' }}>
                  <Input style={{ width: '60%' }} placeholder="ADDRESS" />
                  <Input style={{ width: '40%' }} placeholder="ZIP" />
                </Input.Group>
                <Select placeholder="CITY" style={{ margin: '20px', width: '100%' }}>
                  <Option value="HELSINKI">Helsinki</Option>
                  <Option value="ESPOO">Espoo</Option>
                  <Option value="VANTAA">Vantaa</Option>
                </Select>
                {/* <Input style={{ margin: '20px', width: '100%' }} placeholder={t('form.phone.field')} /> */}
                <TextArea rows={18} style={{ margin: '20px' }} placeholder={t('form.school.description.field')} />
              </div>
              <div>
                <Button type="primary" title={t('setup.continue')} />
                <Button type="ghost" title={t('setup.cancel')} onClick={logout} />
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchoolSetup;

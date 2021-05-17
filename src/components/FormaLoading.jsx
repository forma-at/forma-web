import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import flogo from '../assets/images/logomini.png';
import classes from './AuthBlock.module.scss';
import { useTranslation } from 'react-i18next';


const FormaLoading = () => {
  const { t } = useTranslation();
  const antIcon = <LoadingOutlined style={{ fontSize: 180 }} spin />;
  return (
    <div className={classes.loadingForma}>
      <p>{t("general.loading")}</p>
      <div className={classes.spinnerFormaContainer}>
        <Spin className={classes.spinnerForma} indicator={antIcon} />
        <img className={classes.spinnerlogo} src={flogo} alt="Forma Logo" />
      </div>
    </div>
    

  );
};
  
export default FormaLoading;

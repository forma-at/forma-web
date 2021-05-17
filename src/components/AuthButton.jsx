import classes from './AuthBlock.module.scss';
import { Button } from 'antd';

const AuthButton = ({children}) => {
  return(
    <Button className={classes.Button} type="primary" shape="round" size="large">
        {children}
    </Button>
  );
};

export default AuthButton; 
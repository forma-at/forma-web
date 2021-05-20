/* eslint-disable react/react-in-jsx-scope */
import { Button } from 'antd';
import classes from './AuthBlock.module.scss';

const AuthButton = ({ children }) => {
  return (
    <Button
      className={classes.Button}
      type="primary"
      shape="round"
      size="large"
    >
      {children}
    </Button>
  );
};

export default AuthButton;

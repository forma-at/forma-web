/* eslint-disable react/react-in-jsx-scope */
import { Button } from 'antd';
import mainScreenClasses from '../scss/AuthBlock.module.scss';

const AuthButton = ({ children }) => {
  return (
    <Button
      className={mainScreenClasses.Button}
      type="primary"
      shape="round"
      size="large"
    >
      {children}
    </Button>
  );
};

export default AuthButton;

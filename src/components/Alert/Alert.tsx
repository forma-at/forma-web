import React from 'react';
import { Alert as AntAlert, AlertProps as AntAlertProps } from 'antd';
import classNames from 'classnames';
import classes from './Alert.module.scss';

interface AlertProps extends AntAlertProps {
  shown: boolean;
}

const Alert = ({ shown, ...props }: AlertProps) => {
  if (!shown) return '';
  return (
    <AntAlert {...props} className={classNames(props.className, classes.alert)} />
  );
};

export default Alert;

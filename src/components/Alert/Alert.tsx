import React from 'react';
import { Alert as AntAlert, AlertProps as AntAlertProps } from 'antd';
import classNames from 'classnames';
import styles from './Alert.module.scss';

interface AlertProps extends Omit<AntAlertProps, 'message' | 'type'> {
  error?: string;
  warning?: string;
  success?: string;
  info?: string;
}

const Alert = ({ error, warning, success, info, ...props }: AlertProps) => {
  const message = error || warning || success || info || undefined;
  const type = (error && 'error') || (warning && 'warning') || (success && 'success') || (info && 'info') || undefined;
  if (!message) return '';
  return (
    <AntAlert {...props} message={message} type={type} className={classNames(props.className, styles.alert)} />
  );
};

export default Alert;

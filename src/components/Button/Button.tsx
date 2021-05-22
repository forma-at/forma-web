import React from 'react';
import { Form as AntForm, Button as AntButton, ButtonProps as AntButtonProps } from 'antd';
import classNames from 'classnames';
import classes from './Button.module.scss';

interface ButtonProps extends Omit<AntButtonProps, 'children'> {
  title: string;
}

const Button = ({ title, ...props }: ButtonProps) => {
  return (
    <AntForm.Item>
      <AntButton
        type="primary"
        shape="round"
        size="large"
        htmlType="submit"
        {...props}
        className={classNames(classes.Button, props.className)}
      >
        {title}
      </AntButton>
    </AntForm.Item>
  );
};

export default Button;

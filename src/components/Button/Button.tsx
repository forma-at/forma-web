import React from 'react';
import { Form as AntForm, Button as AntButton, ButtonProps as AntButtonProps } from 'antd';
import { useFormikContext } from 'formik';
import classNames from 'classnames';
import classes from './Button.module.scss';

interface ButtonProps extends Omit<AntButtonProps, 'children'> {
  title: string;
}

const Button = ({ title, ...props }: ButtonProps) => {
  const { isSubmitting } = useFormikContext();
  return (
    <AntForm.Item>
      <AntButton
        type="primary"
        shape="round"
        size="large"
        htmlType="submit"
        disabled={isSubmitting}
        {...props}
        className={classNames(
          classes.Button,
          props.type === 'primary' && classes.ButtonPrimary,
          props.type === 'ghost' && classes.ButtonSecondary,
        )}
      >
        {title}
      </AntButton>
    </AntForm.Item>
  );
};

export default Button;

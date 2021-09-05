import React from 'react';
import { Form as AntForm, Input as AntInput, InputProps as AntInputProps } from 'antd';
import { useField } from 'formik';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';

interface InputProps extends AntInputProps {
  name: string;
}

const Input = ({ name, ...props }: InputProps) => {
  const [field, meta] = useField(name);
  return (
    <AntForm.Item
      help={meta.touched && meta.error}
      validateStatus={meta.touched && meta.error ? 'error' : ''}
    >
      {props.type === 'password' ? (
        <AntInput.Password
          {...field}
          {...props}
          iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
        />
      ) : (
        <AntInput {...field} {...props} />
      )}
    </AntForm.Item>
  );
};

Input.Group = AntInput.Group;

export default Input;

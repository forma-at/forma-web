import React from 'react';
import { Form as AntForm, Checkbox as AntCheckbox, CheckboxProps as AntCheckboxProps } from 'antd';
import { useField } from 'formik';

interface CheckboxProps extends Omit<AntCheckboxProps, 'children'> {
  name: string;
  title: string;
}

const Checkbox = ({ name, title, ...props }: CheckboxProps) => {
  const [field, meta] = useField(name);
  return (
    <AntForm.Item
      help={meta.touched && meta.error}
      validateStatus={meta.touched && meta.error ? 'error' : ''}
    >
      <AntCheckbox
        {...field}
        value={undefined}
        checked={field.value}
        {...props}
      >
        {title}
      </AntCheckbox>
    </AntForm.Item>
  );
};

export default Checkbox;

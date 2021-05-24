import React from 'react';
import { Form as AntForm, Radio as AntRadio, RadioGroupProps as AntRadioGroupProps } from 'antd';
import { useField } from 'formik';

interface RadioGroupProps extends Omit<AntRadioGroupProps, 'children' | 'options'> {
  name: string;
  options: AntRadioGroupProps['options'];
}

export const Radio = ({ name, options, ...props }: RadioGroupProps) => {
  const [field, meta] = useField(name);
  return (
    <AntForm.Item
      help={meta.touched && meta.error}
      validateStatus={meta.touched && meta.error ? 'error' : ''}
    >
      <AntRadio.Group {...field} {...props}>
        {options?.map((option, index) => (typeof option === 'string' ? (
          <AntRadio key={index} value={option}>{option}</AntRadio>
        ) : (
          <AntRadio key={index} value={option.value}>{option.label}</AntRadio>
        )))}
      </AntRadio.Group>
    </AntForm.Item>
  );
};

export default Radio;

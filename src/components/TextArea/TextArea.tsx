import React from 'react';
import { Form as AntForm, Input as AntInput } from 'antd';
import { TextAreaProps as AntTextAreaProps } from 'antd/lib/input';
import { useField } from 'formik';

interface TextAreaProps extends AntTextAreaProps {
  name: string;
}

const TextArea = ({ name, ...props }: TextAreaProps) => {
  const [field, meta] = useField(name);
  return (
    <AntForm.Item
      help={meta.touched && meta.error}
      validateStatus={meta.touched && meta.error ? 'error' : ''}
    >
      <AntInput.TextArea {...field} {...props} />
    </AntForm.Item>
  );
};

export default TextArea;

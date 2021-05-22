import React from 'react';
import { Form as AntForm, FormProps as AntFormProps } from 'antd';
import { useFormikContext } from 'formik';

interface FormProps extends AntFormProps {
  children: React.ReactNode;
}

const Form = ({ children, ...props }: FormProps) => {
  const { submitForm } = useFormikContext();
  return (
    <AntForm {...props} onFinish={submitForm}>
      {children}
    </AntForm>
  );
};

export default Form;

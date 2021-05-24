import React from 'react';
import { Form as AntForm, FormProps as AntFormProps } from 'antd';
import { Formik, FormikConfig, FormikValues } from 'formik';

interface FormProps extends AntFormProps {
  name: string;
  initialValues: FormikValues;
  validationSchema: any | (() => any);
  onSubmit: FormikConfig<FormikValues>['onSubmit'];
  children: React.ReactNode;
}

const Form = ({ name, initialValues, validationSchema, onSubmit, children, ...props }: FormProps) => {
  return (
    <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
      {({ submitForm }) => (
        <AntForm name={name} {...props} onFinish={submitForm}>
          {children}
        </AntForm>
      )}
    </Formik>
  );
};

export default Form;

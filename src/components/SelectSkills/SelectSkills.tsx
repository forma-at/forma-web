import React from 'react';
import { Form as AntForm, Select as AntSelect, SelectProps as AntSelectProps } from 'antd';
import { useField } from 'formik';
import { useTranslation } from 'react-i18next';
import { subjectColors, languageColors } from '../../assets/colors/colors';
import mockSubjects from '../../mock/subjects.json';
import mockLanguages from '../../mock/languages.json';
import SkillItem from './SkillItem';
import styles from './SelectSkills.module.scss';

interface SelectSkillsProps extends AntSelectProps<string> {
  name: string;
  type: 'subjects' | 'languages';
}

const SelectSkills = ({ name, type, ...props }: SelectSkillsProps) => {
  const { t } = useTranslation();
  const [field, meta, helper] = useField<string[]>(name);

  const colors = type === 'subjects' ? subjectColors : languageColors;
  const skills = type === 'subjects' ? mockSubjects : mockLanguages;
  const options = skills.map((skill) => ({ label: t(`${type}.${skill}`), value: skill }));

  const onChange = (value: string) => {
    if (!field.value.includes(value)) helper.setValue([...field.value, value]);
  };

  const onDelete = (value: string) => {
    helper.setValue(field.value.filter((item) => item !== value));
  };

  return (
    <div className={styles.container}>
      <AntForm.Item
        help={meta.touched && meta.error}
        validateStatus={meta.touched && meta.error ? 'error' : ''}
        className={styles.selector}
      >
        <AntSelect
          {...props}
          onBlur={field.onBlur}
          onChange={onChange}
          showSearch
          options={options}
        />
      </AntForm.Item>
      <div className={styles.list}>
        {field.value.map((skill) => (
          <SkillItem
            key={skill}
            title={t(`${type}.${skill}`)}
            color={colors[skill]}
            onDelete={() => onDelete(skill)}
          />
        ))}
      </div>
    </div>
  );
};

export default SelectSkills;

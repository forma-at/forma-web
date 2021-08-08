import React from 'react';
import { useTranslation } from 'react-i18next';
import SkillsTeacher from '../../../components/DashBoard/TeacherPageComponents/Skills';

const Skills = () => {
  const { t } = useTranslation();

  return (
    <div>
      <SkillsTeacher />
    </div>
  );
};

export default Skills;

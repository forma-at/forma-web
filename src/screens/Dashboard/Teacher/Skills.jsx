import React from 'react';
import { useTranslation } from 'react-i18next';
import MainScreenTeacher from '../../../components/DashBoard/MainScreenTeacher';
import SkillsTeacher from '../../../components/DashBoard/TeacherPageComponents/Skills';
import classes from '../../../scss/Teacher.module.scss';

const Skills = () => {
  const { t } = useTranslation();

  return (
    <div>
      <SkillsTeacher />
    </div>
  );
};

export default Skills;

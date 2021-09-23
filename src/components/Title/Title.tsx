import React from 'react';
import styles from './Title.module.scss';

interface TitleProps {
  title?: string;
  children?: React.ReactNode;
}

const Title = ({ title, children }: TitleProps) => {
  return (
    <h1 className={styles.title}>{title || children}</h1>
  );
};

export default Title;

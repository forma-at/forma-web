import React from 'react';
import { Button } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import classes from './BasicModal.module.scss';

const BasicModal = ({ children, show, onClose, props }) => {
  if (!show) {
    return null;
  }

  return (
    <div className={classes.modal}>
      <div className={classes.modalContent}>
        <div className={classes.modalHeader}>
          <Button
            type="primary"
            shape="round"
            icon={<CloseOutlined />}
            onClick={onClose}
            className={classes.closeButton}
          />
        </div>
        { children }
      </div>
    </div>
  );
};

export default BasicModal;

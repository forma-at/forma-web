import React from 'react';
import { Button } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import classes from './BasicModal.module.scss';

const BasicModal = ({ children, show, onClose, button, props }) => {
  if (!show) {
    return null;
  }

  if (button) {
    return (
      <div className={classes.modal}>
        <div className={classes.modalContent}>
          <div className={classes.modalHeader} />
          { children }
        </div>
      </div>
    );
  }
  return (
    <div className={classes.modal}>
      <div className={classes.modalContent}>
        <div className={classes.modalHeader}>
          <Button
            type="primary"
            shape="circle"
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

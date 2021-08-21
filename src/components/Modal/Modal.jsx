import React from 'react';
import { Button } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import styles from './Modal.module.scss';

const Modal = ({ children, show, onClose, button }) => {
  if (!show) {
    return null;
  } else if (button) {
    return (
      <div className={styles.modal}>
        <div className={styles.modalContent}>
          <div className={styles.modalHeader} />
          {children}
        </div>
      </div>
    );
  } else {
    return (
      <div className={styles.modal}>
        <div className={styles.modalContent}>
          <div className={styles.modalHeader}>
            <Button
              type="primary"
              shape="circle"
              icon={<CloseOutlined />}
              onClick={onClose}
              className={styles.closeButton}
            />
          </div>
          {children}
        </div>
      </div>
    );
  }
};

export default Modal;

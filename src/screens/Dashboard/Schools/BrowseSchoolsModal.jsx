import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { List, Modal, Input, Button, Empty } from 'antd';
import { addressToString } from '../../../utils/helpers';

const BrowseSchoolsModal = ({ visible, schools, viewSchool, close }) => {
  const { t } = useTranslation();
  const [search, setSearch] = useState(null);

  const filterFunction = (school) => !search || school.name.toLowerCase().includes(search.toLowerCase());

  if (!visible) return null;
  return (
    <Modal
      visible={true}
      title={t('schools.browse.title')}
      onCancel={() => close()}
      onOk={() => close()}
      footer={null}
    >
      <Input
        autoFocus
        allowClear
        value={search}
        placeholder={t('schools.browse.search')}
        onChange={(e) => setSearch(e.target.value)}
      />
      <List
        itemLayout="horizontal"
        dataSource={schools.filter(filterFunction)}
        pagination={{ pageSize: 5, hideOnSinglePage: true }}
        locale={{ emptyText: (
          <Empty description={t('schools.browse.noMatch')} image={Empty.PRESENTED_IMAGE_SIMPLE} />
        ) }}
        renderItem={(item) => (
          <List.Item
            key={item.id}
            actions={[
              <Button type="ghost" onClick={() => viewSchool(item)}>{t('schools.browse.viewButton')}</Button>,
            ]}
          >
            <List.Item.Meta title={item.name} description={addressToString(item.address)} />
          </List.Item>
        )}
      />
    </Modal>
  );
};

export default BrowseSchoolsModal;

import React from 'react';
import { Input, Button } from 'antd';

const TeacherApproved = () => {
  const { Search } = Input;
  const onSearch = (value) => console.log(value);
  return (
    <div>
      <Search
        placeholder="Teacher"
        allowClear
        enterButton="Search"
        size="large"
        onSearch={onSearch}
      />
      <div>
        <div />
        <div />
        <div>
          <Button type="primary" shape="round" size="default">Approve</Button>
          <Button type="primary" shape="round" size="default">Reject</Button>
        </div>
      </div>
    </div>
  );
};

export default TeacherApproved;

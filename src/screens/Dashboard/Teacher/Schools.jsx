import React from 'react';
import { useTranslation } from 'react-i18next';
import SchoolSearchContainer from '../../../components/DashBoard/TeacherPageComponents/SchoolSearchContainer';
import SchoolDetails from '../../../components/DashBoard/TeacherPageComponents/SchoolDetails';

const Schools = () => {
  const { t } = useTranslation();

  return (
    <div>
      <SchoolSearchContainer>
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="Suomen Ylaaste" address="Liikuntakatu 7, 00000 Helsinki" status="Pending" />
        <SchoolDetails name="Kannelmaen Ylaasten Koulu" address="KannelKuja 2, 00000 Helsinki" status="Pending" />
        <SchoolDetails name="Metropolia University of Applied Sciences" address="Kaarelankuja 2" status="Declined" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="Suomen Ylaaste" address="Liikuntakatu 7, 00000 Helsinki" status="Pending" />
        <SchoolDetails name="Kannelmaen Ylaasten Koulu" address="KannelKuja 2, 00000 Helsinki" status="Pending" />
        <SchoolDetails name="Metropolia University of Applied Sciences" address="Kaarelankuja 2" status="Declined" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="Suomen Ylaaste" address="Liikuntakatu 7, 00000 Helsinki" status="Pending" />
        <SchoolDetails name="Kannelmaen Ylaasten Koulu" address="KannelKuja 2, 00000 Helsinki" status="Pending" />
        <SchoolDetails name="Metropolia University of Applied Sciences" address="Kaarelankuja 2" status="Declined" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="Suomen Ylaaste" address="Liikuntakatu 7, 00000 Helsinki" status="Pending" />
        <SchoolDetails name="Kannelmaen Ylaasten Koulu" address="KannelKuja 2, 00000 Helsinki" status="Pending" />
        <SchoolDetails name="Metropolia University of Applied Sciences" address="Kaarelankuja 2" status="Declined" />
        <SchoolDetails name="SVK" address="Kaarelankuja 2" status="Approved" />
        <SchoolDetails name="Suomen Ylaaste" address="Liikuntakatu 7, 00000 Helsinki" status="Pending" />
        <SchoolDetails name="Kannelmaen Ylaasten Koulu" address="KannelKuja 2, 00000 Helsinki" status="Pending" />
        <SchoolDetails name="Metropolia University of Applied Sciences" address="Kaarelankuja 2" status="Declined" />
      </SchoolSearchContainer>
    </div>
  );
};

export default Schools;

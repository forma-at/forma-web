import * as membershipApi from './membership';
import * as schoolApi from './school';
import * as teacherApi from './teacher';
import * as userApi from './user';

export default {
  ...membershipApi,
  ...schoolApi,
  ...teacherApi,
  ...userApi,
};

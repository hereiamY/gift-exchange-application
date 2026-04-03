export const LOGIN_STATUS = {
  PENDING: 'pending',
  NOT_LOGGED_IN: 'notLoggedIn',
  IS_LOGGED_IN: 'loggedIn',
};

export const SERVER = {
  AUTH_MISSING: 'auth-missing',
  AUTH_INSUFFICIENT: 'auth-insufficient',
  INVALID_USERNAME: 'invalid-username',
  REQUIRED_USERNAME: 'required-username',
  REQUIRED_GROUP_NAME: 'required-group-name',
  INVALID_GROUP_NAME: 'invalid-group-name',
  INVALID_SIGNUP: 'invalid-signup',
  INVALID_LEAVE: 'invalid-leave',
  INVALID_FINALIZE: 'invalid-finalize',
};

export const CLIENT = {
  NETWORK_ERROR: 'networkError',
  NO_SESSION: 'noSession',
};

export const MESSAGES = {
  [CLIENT.NETWORK_ERROR]: 'Trouble connecting to the network. Please try again',
  [SERVER.AUTH_MISSING]: 'Your cookie may expired, please login again',
  [SERVER.AUTH_INSUFFICIENT]: 'Your username/password combination does not match any records, please try again.',
  [SERVER.INVALID_USERNAME]: 'Please enter a valid (letters and/or numbers) username',
  [SERVER.REQUIRED_USERNAME]: 'Please enter the username',
  [SERVER.REQUIRED_GROUP_NAME]: 'Please enter the group name.',
  [SERVER.INVALID_GROUP_NAME]: 'Please enter a valid (letters) and not existing group name.',
  [SERVER.INVALID_SIGNUP]: 'Fail to sign up the group, please try again',
  [SERVER.INVALID_LEAVE]: 'Fail to leave the group, please try again',
  [SERVER.INVALID_FINALIZE]: 'Fail to finalize the group, please make sure there are at least 2 people in the group',
  default: 'Something went wrong.  Please try again',
};


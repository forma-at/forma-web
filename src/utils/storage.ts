// Allowed localStorage item names and constants
type ItemName = 'FormaUserId' | 'FormaBearerToken' | 'FormaPreferredLanguage';
const USER_ID: ItemName = 'FormaUserId';
const BEARER_TOKEN: ItemName = 'FormaBearerToken';
const PREFERRED_LANGUAGE: ItemName = 'FormaPreferredLanguage';

// Disabled localStorage warning
const warningMessage = 'You seem to have localStorage disabled, or your browser does not support it. '
  + 'This will not break the application, but some Quality of Service features might be affected. '
  + 'We recommend using a modern browser while working with this application.';

// Get an item from localStorage
const get = (name: ItemName): string | null => {
  try {
    return window.localStorage.getItem(name);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn(warningMessage);
    return null;
  }
};

// Set an item in localStorage
const set = (name: ItemName, data: string): boolean => {
  try {
    window.localStorage.setItem(name, data);
    return true;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn(warningMessage);
    return false;
  }
};

// Delete an item from localStorage
const del = (name: ItemName): boolean => {
  try {
    window.localStorage.removeItem(name);
    return true;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn(warningMessage);
    return false;
  }
};

const storage = {
  get,
  set,
  del,
  USER_ID,
  BEARER_TOKEN,
  PREFERRED_LANGUAGE,
};

export default storage;

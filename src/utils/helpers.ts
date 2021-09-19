import XRegExp from 'xregexp';
import { Address } from '../types/School';

export const isPhone = (value: string) => !value || XRegExp('^\\+[0-9]{8,16}$').test(value);

export const isName = (value: string) => XRegExp('^[\\pL\\s-\'\.]+$').test(value);

export const addressToString = (address: Address) => (
  `${address.street}, ${address.zip} ${address.city}, ${address.state}, ${address.country}`
);

export const getLinkToOSM = (address: Address) => (
  `https://www.openstreetmap.org/search?query=${encodeURIComponent(addressToString(address))}`
);

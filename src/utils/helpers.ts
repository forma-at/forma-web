import XRegExp from 'xregexp';

export const isPhone = (value: string) => !value || XRegExp('^\\+[0-9]{8,16}$').test(value);

export const isName = (value: string) => XRegExp('^[\\pL\\s-\'\.]+$').test(value);

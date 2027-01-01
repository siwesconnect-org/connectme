import type { PrivacyFieldKey } from './types';

export type PrivacyFieldDefinition = {
  key: PrivacyFieldKey;
  label: string;
  description: string;
};

export const PRIVACY_FIELD_DEFINITIONS: PrivacyFieldDefinition[] = [
  {
    key: 'dateOfBirth',
    label: 'Date of birth',
    description: 'Shares your date of birth with organizations when profile sharing is on.',
  },
  {
    key: 'gender',
    label: 'Gender',
    description: 'Shares your gender with organizations when profile sharing is on.',
  },
  {
    key: 'phoneNumber',
    label: 'Phone number',
    description: 'Shares your phone number with organizations when profile sharing is on.',
  },
  {
    key: 'gpa',
    label: 'GPA',
    description: 'Shares your grade point average (GPA) with organizations when profile sharing is on.',
  },
];

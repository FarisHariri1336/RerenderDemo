export type FormState = {
  name: string;
  email: string;
  bio: string;
};

export type FormActions = {
  updateName: () => void;
  updateEmail: () => void;
  updateBio: () => void;
  reset: () => void;
};

/**
 * Simulated form edits — cycles through sample values to demonstrate
 * state changes without needing text inputs.
 */
export const NAME_VALUES = ['Alice', 'Bob', 'Charlie', 'Diana'];
export const EMAIL_VALUES = ['alice@work.com', 'bob@home.io', 'charlie@dev.co', 'diana@lab.org'];
export const BIO_VALUES = [
  'Frontend engineer',
  'Mobile developer',
  'Full-stack builder',
  'UX enthusiast',
];

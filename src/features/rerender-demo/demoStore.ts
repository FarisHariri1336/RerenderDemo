import { create } from 'zustand';
import { FormState, FormActions, NAME_VALUES, EMAIL_VALUES, BIO_VALUES } from './types';

type FormStore = FormState & FormActions;

/**
 * Zustand store — same profile form state as Context.
 *
 * With selectors, `useDemoStore(s => s.name)` only re-renders when
 * `name` changes. Updating `email` or `bio` has zero effect on the
 * name consumer.
 */
export const useDemoStore = create<FormStore>()((set) => ({
  name: NAME_VALUES[0],
  email: EMAIL_VALUES[0],
  bio: BIO_VALUES[0],

  updateName: () => set((state) => {
    const i = NAME_VALUES.indexOf(state.name);
    return { name: NAME_VALUES[(i + 1) % NAME_VALUES.length] };
  }),

  updateEmail: () => set((state) => {
    const i = EMAIL_VALUES.indexOf(state.email);
    return { email: EMAIL_VALUES[(i + 1) % EMAIL_VALUES.length] };
  }),

  updateBio: () => set((state) => {
    const i = BIO_VALUES.indexOf(state.bio);
    return { bio: BIO_VALUES[(i + 1) % BIO_VALUES.length] };
  }),

  reset: () => set({
    name: NAME_VALUES[0],
    email: EMAIL_VALUES[0],
    bio: BIO_VALUES[0],
  }),
}));

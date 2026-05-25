import React, { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react';
import { FormState, FormActions, NAME_VALUES, EMAIL_VALUES, BIO_VALUES } from './types';

type FormContextValue = FormState & FormActions;

const FormContext = createContext<FormContextValue | undefined>(undefined);

type FormProviderProps = { children: ReactNode };

/**
 * Context-based form state.
 *
 * All three fields (name, email, bio) belong to one user profile form.
 * Splitting this into 3 separate contexts would be absurd — it's one entity.
 *
 * The problem: when `name` changes, the entire context value changes,
 * so components that only read `email` or `bio` also re-render.
 */
export function FormProvider({ children }: FormProviderProps) {
  const [name, setName] = useState(NAME_VALUES[0]);
  const [email, setEmail] = useState(EMAIL_VALUES[0]);
  const [bio, setBio] = useState(BIO_VALUES[0]);

  const updateName = useCallback(() => {
    setName(prev => {
      const i = NAME_VALUES.indexOf(prev);
      return NAME_VALUES[(i + 1) % NAME_VALUES.length];
    });
  }, []);

  const updateEmail = useCallback(() => {
    setEmail(prev => {
      const i = EMAIL_VALUES.indexOf(prev);
      return EMAIL_VALUES[(i + 1) % EMAIL_VALUES.length];
    });
  }, []);

  const updateBio = useCallback(() => {
    setBio(prev => {
      const i = BIO_VALUES.indexOf(prev);
      return BIO_VALUES[(i + 1) % BIO_VALUES.length];
    });
  }, []);

  const reset = useCallback(() => {
    setName(NAME_VALUES[0]);
    setEmail(EMAIL_VALUES[0]);
    setBio(BIO_VALUES[0]);
  }, []);

  const value = useMemo<FormContextValue>(() => ({
    name,
    email,
    bio,
    updateName,
    updateEmail,
    updateBio,
    reset,
  }), [name, email, bio, updateName, updateEmail, updateBio, reset]);

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
}

export function useFormContext(): FormContextValue {
  const context = useContext(FormContext);
  if (context === undefined) {
    throw new Error('useFormContext must be used within FormProvider');
  }
  return context;
}

import { useCallback, useState } from 'react';
import { hasFormErrors } from '../utils/validation';

/**
 * Custom controlled form hook supporting:
 * - validation on blur
 * - validation on change after first touch
 * - accessible aria-invalid and aria-describedby helpers
 */
export function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const runValidation = useCallback(
    (nextValues) => (validate ? validate(nextValues) : {}),
    [validate]
  );

  const handleChange = useCallback(
    (event) => {
      const { name, value } = event.target;
      setValues((prev) => {
        const updated = { ...prev, [name]: value };
        if (touched[name]) {
          const nextErrors = runValidation(updated);
          setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: nextErrors[name] || '',
          }));
        }
        return updated;
      });
    },
    [runValidation, touched]
  );

  const handleBlur = useCallback(
    (event) => {
      const { name } = event.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      const nextErrors = runValidation(values);
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: nextErrors[name] || '',
      }));
    },
    [runValidation, values]
  );

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();

      const allTouched = Object.keys(values).reduce((acc, key) => {
        acc[key] = true;
        return acc;
      }, {});
      setTouched(allTouched);

      const validationErrors = runValidation(values);
      setErrors(validationErrors);

      if (hasFormErrors(validationErrors)) {
        return false;
      }

      setIsSubmitting(true);
      try {
        await onSubmit(values);
        return true;
      } finally {
        setIsSubmitting(false);
      }
    },
    [onSubmit, runValidation, values]
  );

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const getFieldProps = useCallback(
    (name, errorId) => {
      const hasError = Boolean(touched[name] && errors[name]);
      return {
        name,
        value: values[name] ?? '',
        onChange: handleChange,
        onBlur: handleBlur,
        'aria-invalid': hasError ? 'true' : 'false',
        'aria-describedby': hasError ? errorId : undefined,
      };
    },
    [errors, handleBlur, handleChange, touched, values]
  );

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    getFieldProps,
  };
}

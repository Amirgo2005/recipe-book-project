import { useState, useCallback } from "react";

function useForm(initialValues, validationRules = {}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = useCallback(
    (fieldName, fieldValue) => {
      const rules = validationRules[fieldName];
      if (!rules) return "";

      if (rules.required && !String(fieldValue).trim()) {
        return rules.required === true
          ? "This field is required"
          : rules.required;
      }

      if (rules.minLength && String(fieldValue).trim().length < rules.minLength) {
        return `Minimum ${rules.minLength} characters required`;
      }

      if (rules.maxLength && String(fieldValue).trim().length > rules.maxLength) {
        return `Maximum ${rules.maxLength} characters allowed`;
      }

      if (rules.pattern && !rules.pattern.test(String(fieldValue))) {
        return rules.patternMessage || "Invalid format";
      }

      if (rules.custom) {
        return rules.custom(fieldValue, values) || "";
      }

      return "";
    },
    [validationRules, values]
  );

  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      setValues((prev) => ({ ...prev, [name]: value }));

      if (touched[name]) {
        const errorMsg = validate(name, value);
        setErrors((prev) => ({ ...prev, [name]: errorMsg }));
      }
    },
    [touched, validate]
  );

  const handleBlur = useCallback(
    (e) => {
      const { name, value } = e.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      const errorMsg = validate(name, value);
      setErrors((prev) => ({ ...prev, [name]: errorMsg }));
    },
    [validate]
  );

  const validateAll = useCallback(() => {
    const allErrors = {};
    let isValid = true;

    Object.keys(validationRules).forEach((field) => {
      const errorMsg = validate(field, values[field] ?? "");
      if (errorMsg) {
        allErrors[field] = errorMsg;
        isValid = false;
      }
    });

    setErrors(allErrors);
    setTouched(
      Object.keys(validationRules).reduce((acc, k) => ({ ...acc, [k]: true }), {})
    );

    return isValid;
  }, [validate, validationRules, values]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    reset,
    setValues,
  };
}

export default useForm;
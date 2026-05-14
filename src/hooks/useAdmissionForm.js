import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const initialValues = {
  name: '',
  mobile: '',
  state: '',
  email: '',
  program: '',
};

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  }

  if (!/^[6-9]\d{9}$/.test(values.mobile.trim())) {
    errors.mobile = 'Enter a valid 10-digit mobile number.';
  }

  if (!values.state) {
    errors.state = 'Please select your state.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.program) {
    errors.program = 'Please select a program interest.';
  }

  return errors;
}

export function useAdmissionForm() {
  const navigate = useNavigate();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const visibleErrors = useMemo(
    () =>
      Object.entries(errors).reduce((currentErrors, [field, message]) => {
        if (touched[field]) {
          currentErrors[field] = message;
        }

        return currentErrors;
      }, {}),
    [errors, touched],
  );

  function updateField(event) {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    setErrors(validate(nextValues));
  }

  function markTouched(event) {
    setTouched((currentTouched) => ({ ...currentTouched, [event.target.name]: true }));
  }

  function submitForm(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({
      name: true,
      mobile: true,
      state: true,
      email: true,
      program: true,
    });

    if (Object.keys(nextErrors).length === 0) {
      navigate('/success', { state: { applicantName: values.name, program: values.program } });
    }
  }

  return {
    values,
    errors: visibleErrors,
    updateField,
    markTouched,
    submitForm,
  };
}

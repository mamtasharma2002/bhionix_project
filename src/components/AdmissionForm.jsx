import { programs } from '../data/siteContent.js';
import { useAdmissionForm } from '../hooks/useAdmissionForm.js';

const states = ['Delhi NCR', 'Uttar Pradesh', 'Rajasthan', 'Madhya Pradesh', 'Haryana', 'Bihar', 'Other'];

const formFields = [
  {
    label: 'Name',
    name: 'name',
    placeholder: 'Your full name',
    isRequired: true,
  },
  {
    label: 'Mobile',
    name: 'mobile',
    placeholder: '10-digit number',
    inputMode: 'numeric',
    isRequired: true,
  },
  {
    label: 'Email',
    name: 'email',
    placeholder: 'name@example.com',
    type: 'email',
    isRequired: true,
  },
  {
    label: 'State',
    name: 'state',
    placeholder: 'Select state',
    type: 'select',
    options: states,
    isRequired: true,
  },
];

export default function AdmissionForm() {
  const { values, errors, updateField, markTouched, submitForm } = useAdmissionForm();

  return (
      <form className="admission-form" noValidate onSubmit={submitForm}>
        <h2>Admissions Open 2025</h2>
        <p className="admission-form__subtitle">Take the first step towards your career</p>
        <div className="form-grid">
          {formFields.map(({ label, name, placeholder, type = 'text', options, inputMode, isRequired }) => (
            <label key={name}>
              {label}
              {isRequired ? ' *' : ''}
              {type === 'select' ? (
                <select
                  name={name}
                  value={values[name]}
                  onChange={updateField}
                  onBlur={markTouched}
                  required={isRequired}
                  aria-invalid={Boolean(errors[name])}
                >
                  <option value="">{placeholder}</option>
                  {options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  name={name}
                  value={values[name]}
                  onChange={updateField}
                  onBlur={markTouched}
                  placeholder={placeholder}
                  type={type}
                  inputMode={inputMode}
                  required={isRequired}
                  aria-invalid={Boolean(errors[name])}
                />
              )}
              {errors[name] ? <span className="field-error">{errors[name]}</span> : null}
            </label>
          ))}
        </div>
        <label>
          Select Program Interest *
          <select name="program" value={values.program} onChange={updateField} onBlur={markTouched} aria-invalid={Boolean(errors.program)}>
            <option value="">Choose a program</option>
            {programs.map((program) => (
              <option key={program} value={program}>
                {program}
              </option>
            ))}
          </select>
          {errors.program ? <span className="field-error">{errors.program}</span> : null}
        </label>
        <button className="button button--primary button--full" type="submit">
          Register Now
        </button>
        <p className="form-note">By registering, you agree to receive communications from Sanskriti University.</p>
      </form>
  );
}

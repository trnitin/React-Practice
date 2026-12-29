import { useState } from "react";
import { useToast } from "../context/ToastContext.jsx";

/**
 * Controlled form with hand-rolled validation (no library).
 *  - every input's value comes from state (controlled)
 *  - validate on blur (touched) and again on submit
 *  - rules: required, email format, min length, passwords match
 *  - errors show inline; submit is blocked until valid
 */
const EMPTY = { name: "", email: "", password: "", confirm: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";

  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter a valid email.";

  if (!values.password) errors.password = "Password is required.";
  else if (values.password.length < 8)
    errors.password = "Must be at least 8 characters.";

  if (values.confirm !== values.password)
    errors.confirm = "Passwords do not match.";

  return errors;
}

export default function ControlledFormPage() {
  const toast = useToast();
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = validate(values);
  // show an error only after the field was blurred, or after a submit attempt
  const showError = (field) => (touched[field] || submitted) && errors[field];

  const onChange = (e) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) {
      toast.error("Please fix the errors first.");
      return;
    }
    toast.success(`Welcome, ${values.name}!`);
    setValues(EMPTY);
    setTouched({});
    setSubmitted(false);
  };

  const fields = [
    { name: "name", label: "Name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "password", label: "Password", type: "password" },
    { name: "confirm", label: "Confirm password", type: "password" },
  ];

  return (
    <div className="page">
      <h1>Controlled Form</h1>
      <p className="muted">
        Every field is controlled by state; validation is written by hand (no
        library). Errors appear after blur or a submit attempt.
      </p>

      <form className="form" onSubmit={onSubmit} noValidate>
        {fields.map((f) => (
          <div className="field" key={f.name}>
            <label htmlFor={f.name}>{f.label}</label>
            <input
              id={f.name}
              name={f.name}
              type={f.type}
              className={`input ${showError(f.name) ? "has-error" : ""}`}
              value={values[f.name]}
              onChange={onChange}
              onBlur={onBlur}
            />
            {showError(f.name) && (
              <span className="field__error">{errors[f.name]}</span>
            )}
          </div>
        ))}

        <button className="btn" type="submit">
          Create account
        </button>
      </form>
    </div>
  );
}

import { useState } from "react";
import { useToast } from "../context/ToastContext";

/**
 * Typed controlled form. TS concepts on show:
 *  - an interface for the form values
 *  - `Partial<Record<keyof FormValues, string>>` for errors — utility types
 *    (keyof -> the field names; Record -> map them to strings; Partial -> all optional)
 *  - typed events: React.ChangeEvent<HTMLInputElement>, React.FormEvent
 */
interface FormValues {
  name: string;
  email: string;
  password: string;
  confirm: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY: FormValues = { name: "", email: "", password: "", confirm: "" };

function validate(v: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!v.name.trim()) errors.name = "Name is required.";
  if (!v.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = "Enter a valid email.";
  if (!v.password) errors.password = "Password is required.";
  else if (v.password.length < 8) errors.password = "Must be at least 8 characters.";
  if (v.confirm !== v.password) errors.confirm = "Passwords do not match.";
  return errors;
}

export default function ControlledForm() {
  const toast = useToast();
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const errors = validate(values);
  const showError = (field: keyof FormValues) =>
    (touched[field] || submitted) && errors[field];

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onBlur = (e: React.FocusEvent<HTMLInputElement>) =>
    setTouched((t) => ({ ...t, [e.target.name]: true }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return toast.error("Please fix the errors first.");
    toast.success(`Welcome, ${values.name}!`);
    setValues(EMPTY);
    setTouched({});
    setSubmitted(false);
  };

  const fields: Array<{ name: keyof FormValues; label: string; type: string }> = [
    { name: "name", label: "Name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "password", label: "Password", type: "password" },
    { name: "confirm", label: "Confirm password", type: "password" },
  ];

  return (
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
          {showError(f.name) && <span className="field__error">{errors[f.name]}</span>}
        </div>
      ))}
      <button className="btn" type="submit">
        Create account
      </button>
    </form>
  );
}

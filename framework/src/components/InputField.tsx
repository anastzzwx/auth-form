type InputFieldProps = {
  id: string;
  label: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  error?: string;
};

export function InputField({
  id,
  label,
  type,
  value,
  onChange,
  placeholder,
  autoComplete,
  error,
}: InputFieldProps) {
  return (
    <div className={`form__field${error ? ' form__field--error' : ''}`}>
      <label htmlFor={id} className="form__label">
        {label}
      </label>
      <input
        id={id}
        type={type}
        className="form__input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        aria-required="true"
      />
      {error && (
        <span className="form__error" role="alert" aria-live="polite">
          {error}
        </span>
      )}
    </div>
  );
}
import { useState } from "react";
import clsx from "clsx";

type AmountInputProps = {
  value?: number;
  onChange: (value: number) => void;
  placeholder?: string;
  error?: string;
  label?: string;
  name?: string;
};

export function AmountInput({
  value,
  onChange,
  placeholder,
  error,
  label,
  name,
}: AmountInputProps) {
  const [displayValue, setDisplayValue] = useState(
    value ? value.toLocaleString() : ""
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/,/g, "");
    if (!raw) {
      setDisplayValue("");
      onChange(0);
      return;
    }
    const num = Number(raw);
    if (!isNaN(num)) {
      setDisplayValue(num.toLocaleString());
      onChange(num);
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.select();
  };

  return (
    <div className="input-root">
      {label && (
        <label htmlFor={name} className="input-label mb-1 block text-sm font-medium">
          {label}
        </label>
      )}
      <div className="input-wrapper relative mt-1.5">
        <input
          id={name}
          name={name}
          type="text"
          inputMode="numeric"
          value={displayValue}
          onChange={handleChange}
          onFocus={handleFocus}
          placeholder={placeholder}
          className={clsx(
            "form-input-base form-input peer w-full rounded-md border px-3 py-2 text-sm",
            "focus:border-primary-600 dark:border-dark-450 dark:hover:border-dark-400 dark:focus:border-primary-500",
            "border-gray-300 hover:border-gray-400",
            error && "border-error dark:border-error-lighter"
          )}
        />
      </div>
      {error && (
        <span className="input-text-error mt-1 text-xs text-error dark:text-error-lighter">
          {error}
        </span>
      )}
    </div>
  );
}

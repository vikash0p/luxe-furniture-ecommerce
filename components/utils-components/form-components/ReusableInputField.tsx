import React from "react";

interface InputFieldProps {
  id: string;
  type: string;
  label: string;
  value: string;
  name: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}

const ReusableInputField: React.FC<InputFieldProps> = ({
  id,
  type,
  label,
  value,
  name,
  onChange,
  required = true,
  autoComplete,
  inputMode,
}) => {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-stone-800">
        {label}
      </label>
      <input
        type={type}
        id={id}
        value={value}
        name={name}
        onChange={onChange}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base text-stone-900 shadow-sm transition placeholder:text-stone-400 hover:border-stone-400 focus:border-rose-800 focus:outline-none focus:ring-4 focus:ring-rose-900/10"
      />
    </div>
  );
};

export default ReusableInputField;

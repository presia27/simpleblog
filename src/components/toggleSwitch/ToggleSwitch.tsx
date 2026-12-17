/**
 * This file was generated in its entirety by Claude Sonnet 5.5.
 * All rights relinquished for the contents of this file.
 */

import { useId, useState, type ReactNode } from "react";

export interface ToggleSwitchProps {
  /** Pass to control the switch from the parent */
  checked?: boolean;
  /** Starting value when uncontrolled */
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: ReactNode;
  disabled?: boolean;
}

export default function ToggleSwitch({
  checked,
  defaultChecked = false,
  onChange,
  label = "Enable notifications",
  disabled = false,
}: ToggleSwitchProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = checked ?? internal; // controlled if `checked` is passed
  const labelId = useId(); // React 18+

  const toggle = (): void => {
    if (checked === undefined) setInternal(!isOn);
    onChange?.(!isOn);
  };

  return (
    <label className="inline-flex cursor-pointer items-center gap-3 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50">
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        aria-labelledby={labelId}
        disabled={disabled}
        onClick={toggle}
        className={`relative inline-flex h-6 w-11 shrink-0 rounded-full p-0.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed motion-reduce:transition-none ${
          isOn ? "bg-blue-600" : "bg-gray-300"
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-5 w-5 rounded-full bg-white shadow transition-transform motion-reduce:transition-none ${
            isOn ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
      <span id={labelId} className="select-none text-sm font-medium">
        {label}
      </span>
    </label>
  );
}
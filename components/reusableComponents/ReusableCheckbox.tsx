'use client'
import React from "react";
import { Checkbox } from "../ui/checkbox"; // The Radix UI Checkbox
import { Label } from "../ui/label";

// Define prop types for the reusable checkbox component
interface ReusableCheckboxProps {
  id: string;
  name: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

const ReusableCheckbox: React.FC<ReusableCheckboxProps> = ({
  id,
  name,
  checked,
  onCheckedChange,
}) => {
  return (
    <div className="group flex items-center gap-2.5 rounded-md py-0.5">
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={onCheckedChange}
        value={name}
      />
      <Label htmlFor={id} className="cursor-pointer text-sm font-medium text-slate-600 transition-colors group-hover:text-slate-950">{name.charAt(0).toUpperCase() + name.slice(1)}</Label>
    </div>
  );
};

export default ReusableCheckbox;

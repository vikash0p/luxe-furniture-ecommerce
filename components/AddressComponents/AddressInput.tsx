import type { ChangeEvent } from 'react';

interface AddressInputProps {
	label: string;
	name: string;
	type?: string;
	value: string;
	onChange: (event: ChangeEvent<HTMLInputElement>) => void;
	placeholder?: string;
	autoComplete?: string;
	required?: boolean;
}

const AddressInput = ({
	label,
	name,
	type = 'text',
	value,
	onChange,
	placeholder,
	autoComplete,
	required = false,
}: AddressInputProps) => (
	<div>
		<label
			htmlFor={name}
			className='block text-sm font-semibold text-slate-800'
		>
			{label}
		</label>
		<input
			id={name}
			name={name}
			type={type}
			value={value}
			onChange={onChange}
			placeholder={placeholder}
			autoComplete={autoComplete}
			required={required}
			className='mt-2 w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/10'
		/>
	</div>
);

export default AddressInput;

import RegisterForm from '@/components/utils-components/form-components/RegisterForm';
import { RegisterMeta } from "@/src/meta/RegisterMeta";
import React from 'react';

export const metadata = RegisterMeta;
const Register = () => {
	return (
		<div className='flex min-h-[80vh] w-full items-center justify-center bg-stone-50 px-4 py-12 sm:px-6'>
			<RegisterForm />
		</div>
	);
};

export default Register;

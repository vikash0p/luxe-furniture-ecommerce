import LoginForm from '@/components/utils-components/form-components/LoginForm';
import React from 'react';
import { LoginMeta } from '@/src/meta/LoginMeta';
export const metadata = LoginMeta;
const Login = () => {
  return (
    <div className="flex min-h-[80vh] w-full items-center justify-center bg-stone-50 px-4 py-12 sm:px-6">
      <LoginForm />
    </div>
  );
};

export default Login;

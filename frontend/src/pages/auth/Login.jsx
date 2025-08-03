import CommonForm from '@/components/common/form'
import { loginFormControls } from '@/config'
import { loginUser } from '@/store/auth-slice'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'

const initialState = {
  email: '',
  password: ''  // Fixed typo: 'passowrd' to 'password'
}

const AuthLogin = () => {
  const [formData, setFormData] = useState(initialState)
  const dispatch = useDispatch();

  function onSubmit(event) {
    event.preventDefault();

    dispatch(loginUser(formData)).then((data) => {
      if (data?.payload?.success) {
        toast({
          title: data?.payload?.message,
        });
      } else {
        toast.error(data?.payload?.message, {
          style: { background: '#f20723', color: 'white' }
        })
      }
    })
  }

  return (
    <div className='mx-auto w-full max-w-md space-y-6'>
      <div className='text-center'>
        <h1 className='text-3xl font-bold tracking-tight text-foregorund'>Don't have an account?</h1>
        <p className='mt-2'>Sign in to your account</p>
        <Link className='font-medium ml-2 text-primary hover:underline' to='/auth/register'>Register</Link>
      </div>
      <CommonForm
        formControls={loginFormControls}
        buttonText={'Sign In'}
        formData={formData}
        setFormData={setFormData}
        onSubmit={onSubmit}
      />
    </div>
  )
}

export default AuthLogin
import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import LoginImg from '../assets/image/loginimg1.png'
import InputElement from '../components/Input/Input';
import { useForm } from 'react-hook-form';
import PasswordInput from '../components/Input/PasswordInput';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import SubmitButton from '../components/Button/SubmitButton';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useMutation } from '@tanstack/react-query';


const validationSchema = z.object({
  email:  z.string().email("Please enter a valid email").regex(/^[a-zA-Z0-9._%+-]+@gmail\.(com|co\.in)$/, { message: "Please enter a valid email" }),
  password: z.string().min(6, ' Invalid Password '),
});

const LoginPage: React.FC = () => {
  type logintype = z.infer<typeof validationSchema>
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, touchedFields } } = useForm<logintype>({
    resolver: zodResolver(validationSchema)
  })

    const LoginMutation = useMutation({
      mutationFn:(params:{data:object})=>{
        return axios.post('http://localhost:3000/user/login', params.data).then((response) => {
          if (response.data.token) {
            localStorage.setItem('name', response.data.name);
            localStorage.setItem('user_id', response.data.id);
            localStorage.setItem('token', response.data.token);
            var role = response.data.role
            localStorage.setItem('role', response.data.role);
  
  
            if (role == 'user') {
  
              toast.success('User registered successfully');
              navigate(`/user/dashboard`);;
            }
            else {
              navigate(`/admin/dashboard`);;
            }
          }
        }).catch((err) => {
          console.log(err)
          toast.warning('invalid credentials');
        });
      }
    }) 

  const loginApi = (data: logintype) => {
    if (data.email && data.password) {
      const loginData = { email: data.email, password: data.password }
      LoginMutation.mutate({data:loginData})
     
    }
  }
  return (
    <div className="flex flex-col md:flex-row bg-gray-100 h-screen">
      <div className="hidden lg:flex w-1/2 justify-center items-center">
        <img
          src={LoginImg}
          alt="Login"
          className="max-h-[80%] object-contain"
        />

      </div>
      <div className="w-screen lg:w-1/2 h-full flex items-center justify-center p-4">

        <form
          onSubmit={handleSubmit(loginApi)}
          className=""
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome Back</h2>
          <p className="text-gray-600 mb-4">Log in to test your knowledge 🎯.</p>



          <div className="mb-4">
            {touchedFields.email && errors.email && <span className='text-red-500 font-semibold text-sm'>{errors.email.message}</span>}
            <InputElement
              label='Email :'
              type="email"
              {...register('email')}
              placeholder="Amit@gmail.com"
              className='md:w-[600px] w-full px-4 py-3 text-sm bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'

            />

          </div>




          <div className="mb-4">
            {touchedFields.password && errors.password && <span className='text-red-500 font-semibold text-sm'>{errors.password.message}</span>}
            <PasswordInput
              label='password :'
              //   className='md:w-[600px] w-full px-4 py-3 text-sm bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
              {...register('password')}
              placeholder="x x x x x x x x"
            />

          </div>


          <SubmitButton
            type="submit"
            className="w-full sm:w-[400px] md:w-[600px] lg:w-[600px] py-3 px-6 
             bg-purple-600 text-white text-xl font-semibold rounded-lg 
             hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400 
             transition-all duration-200 mx-auto block"
            label="Login"
          />


          <p className="text-sm text-gray-600 mt-4">
            Don't have an account?{' '}
            <Link to="/signup" className="text-blue-600 hover:text-blue-800">
              Register here
            </Link>
          </p>
        </form>

      </div>



    </div>
  );
}

export default LoginPage
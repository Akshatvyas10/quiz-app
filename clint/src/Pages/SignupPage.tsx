import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import LoginImg from '../assets/image/loginimg1.png'
import InputElement from '../components/Input/Input'
import PasswordInput from '../components/Input/PasswordInput'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { toast } from 'react-toastify';
import { useMutation } from '@tanstack/react-query'
const validation = z.object({
    name: z.string().min(2, 'Name is required'),
    email:  z.string().email("Please enter a valid email").regex(/^[a-zA-Z0-9._%+-]+@gmail\.(com|co\.in)$/, { message: "Please enter a valid email" }),
    password: z.string().min(8, 'Password must be 8 characters ').max(18, 'Password must less then 18 characters ')
})

const SignupPage: React.FC = () => {
    type signupType = z.infer<typeof validation>
    const navigate = useNavigate()
    const { register, handleSubmit, formState: { errors, touchedFields } } = useForm<signupType>({
        resolver: zodResolver(validation)
    })


        const signUpMutation = useMutation({
          mutationFn:(params:{data:object})=>{
            return axios.post('http://localhost:3000/user/signup', params.data).then((response) => {
                if (response.data.token) {
                    localStorage.setItem('name', response.data.name);
                    localStorage.setItem('user_id', response.data.id);
                    localStorage.setItem('token', response.data.token);
                    localStorage.setItem('role', response.data.role);
                    toast.success('User registered successfully');
                    navigate(`/user/dashboard`);;
                }
            }).catch((err) => {
                console.log(err)
                toast.warning('user already registered');
            })
          }
        }) 
    


    const signupApi = (data: signupType) => {
        if (data.email && data.name && data.password) {
            const signupData = { name: data.name, email: data.email, password: data.password }
            signUpMutation.mutate({data:signupData})
        }
    }
    return (
        <div className="flex flex-col md:flex-row bg-gray-100 h-screen ">
            {/* left Image Section */}
            <div className="hidden lg:flex w-1/2 justify-center items-center">
                <img
                    src={LoginImg}
                    alt="Login"
                    className="max-h-[80%] object-contain"
                />

            </div>
            {/* signup Form */}
            <div className="w-screen  lg:w-1/2 h-full flex items-center  justify-center p-4">
                <form className="" onSubmit={handleSubmit(signupApi)}>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2 ">Create your account and start crushing questions!</h2>
                    <p className="text-gray-600 mb-4 "> Ready to put your brain to the test? Sign up now! 🧠</p>


                    {/* Name Input */}
                    <div className=' flex space-x-4 w-auto'>
                        <div>
                            {errors.name && touchedFields.name && <span className='text-red-600 font-semibold'>{errors.name.message}</span>}<br />
                            <InputElement
                                label='Name'
                                type="text"
                                {...register('name')}
                                placeholder="Amit"
                                className='md:w-[295px]  w-auto block px-4 py-3 mb-4 text-sm bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
                            />
                        </div>
                        {/* Email Input */}
                        <div>
                            {errors.email && touchedFields.email && <span className='text-red-600 font-semibold'>{errors.email.message}</span>}<br />
                            <InputElement
                                label='Email Address'
                                type="email"
                                {...register('email')}
                                placeholder="Amit@gmail.com"
                                className="md:w-[295px]  w-auto block px-4 py-3 mb-4 text-sm bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                    {/* Password Input */}
                    {errors.password && touchedFields.password && <span className='text-red-600 font-semibold'>{errors.password.message}</span>}<br />
                    <PasswordInput
                        label='Password'
                        maxLength={18}
                        {...register('password')}
                        placeholder="Min 8 characters"
                    />
                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="md:w-[600px]  w-full block py-3 bg-purple-600 text-white text-xl font-semibold rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >

                        Sign Up
                    </button>

                    {/* Optional Signup Link */}
                    <p className="text-sm text-gray-600 mt-4 ">
                        Already have an account?{' '}
                        <Link to="/" className="text-blue-600 hover:text-blue-800">
                            Login here
                        </Link>
                    </p>
                </form>
            </div>



        </div>
    )
}

export default SignupPage
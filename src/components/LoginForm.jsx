import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router'
import { MyShop } from '../contexts/MyContext'
import {useForm} from 'react-hook-form'

const LoginForm = () => {


  let{recentUser,setRecentUSer,userList,setCurrentUser}=useContext(MyShop)

   const {
      register,
      handleSubmit,
      reset,
      formState: { errors },
    } = useForm()

    let [loginError,setLoginError]=useState(false)

  console.log(recentUser)

    let navigate=useNavigate();
  return (
    <div className="w-full max-w-md rounded-2xl border border-white/15 bg-white/10 p-8 text-white shadow-2xl backdrop-blur-xl">
      {/* Header */}
      <div className="mb-8 space-y-1.5">
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Welcome back
        </h2>
        <p className="text-sm text-zinc-300">
          Enter your credentials to access your Asterion account.
        </p>
      </div>

      {/* Form */}
      <form className="space-y-5"
      onSubmit={handleSubmit((data)=>{
        userList.forEach((user)=>{
          if(user.email===data.email && user.password===data.password){
            setLoginError(false)
           setCurrentUser(user)
            navigate('/asterion')
          }else if((user.email===data.email && user.password!==data.password) || (user.email!==data.email && user.password===data.password) ||(user.email!==data.email && user.password!==data.password)){
            setLoginError(true)
            
          }
        })

        setRecentUSer({})

      })}>
        {/* Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-medium uppercase tracking-wider text-zinc-300"
          >
            Email
          </label>
          <input
            name="email"
            type="email"
            value={recentUser.email}
            placeholder="name@example.com"
            className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-400 outline-none transition focus:border-white/50 focus:bg-white/10"
            {...register("email")}
          />
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="password"
              className="block text-xs font-medium uppercase tracking-wider text-zinc-300"
            >
              Password
            </label>
            <a
              href="#"
              className="text-xs text-zinc-300 transition hover:text-white"
            >
              Forgot password?
            </a>
          </div>
          <input
            name="password"
            type="password"
            value={recentUser.password}
            placeholder="••••••••"
            className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-400 outline-none transition focus:border-white/50 focus:bg-white/10"
            {...register("password")}
          />
        </div>

        {loginError && <p className='text-red-800'>{"Invalid email or password!"}</p>}            

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-2 w-full rounded-lg bg-red-500 py-3 text-sm font-semibold text-white transition hover:bg-red-600 active:scale-[0.99]"
        >
          Sign In
        </button>
      </form>

      {/* Footer */}
      <span className="mt-6 text-center text-sm text-zinc-300">
        Don&apos;t have an account?{' '}</span>
        <span
          onClick={()=>{
            navigate('/register')
          }}
          className="font-medium text-red-500 underline-offset-4 transition hover:underline"
        >
          Sign up
        </span>
      
    </div>
  )
}

export default LoginForm

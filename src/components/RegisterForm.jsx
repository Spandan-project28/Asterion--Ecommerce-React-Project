import React, { useContext } from 'react'
import { useNavigate } from 'react-router'
import {useForm} from 'react-hook-form'
import { MyShop } from '../contexts/MyContext'


const RegisterForm = () => {

  let {userList, setUserList,setRecentUSer}=useContext(MyShop)
  

  let navigate=useNavigate()
    const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({mode:"onChange"})
  return (
    <div className="w-full max-w-md rounded-2xl border border-white/15 bg-white/10 p-8 text-white shadow-2xl backdrop-blur-xl">
      {/* Header */}
      <div className="mb-8 space-y-1.5">
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Create an account
        </h2>
        <p className="text-sm text-zinc-300">
          Enter your details to join Asterion.
        </p>
      </div>

      {/* Form */}
      <form className="space-y-5" onSubmit={handleSubmit((data)=>{
       
        let localStorageSetter=[...userList,data]
        localStorage.setItem('user',JSON.stringify(localStorageSetter))
       setUserList(localStorageSetter)
        setRecentUSer(data)
        reset()
        navigate('/login')
      })}>
        {/* Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="name"
            className="block text-xs font-medium uppercase tracking-wider text-zinc-300"
          >
            Name
          </label>
          <input
            name="name"
            type="text"
            placeholder="John Doe"
            className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-400 outline-none transition focus:border-white/50 focus:bg-white/10"
            {...register("name",
              {required:"Name reqruired!"}
            )}
          />
          {errors.name&& <p className='text-red-800'>{errors.name.message}</p>}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-medium uppercase tracking-wider text-zinc-300"
          >
            Email
          </label>
          <input
            email="email"
            type="email"
            placeholder="name@example.com"
            className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-400 outline-none transition focus:border-white/50 focus:bg-white/10"
             {...register("email",
              {required:"email required!",
                pattern:{
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Invalid email!"
                }
              }
             )}
          />
          {errors.email&& <p className='text-red-800'>{errors.email.message}</p>}
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="block text-xs font-medium uppercase tracking-wider text-zinc-300"
          >
            Password
          </label>
          <input
            name="password"
            type="password"
            placeholder="••••••••"
            className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-400 outline-none transition focus:border-white/50 focus:bg-white/10"
             {...register("password",
              {required: "Password required!"}
             )}
          />
          {errors.password&& <p className='text-red-800'>{errors.password.message}</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-2 w-full rounded-lg bg-red-500 py-3 text-sm font-semibold text-white transition hover:bg-red-600 active:scale-[0.99]"
        >
          Sign Up
        </button>
      </form>

      {/* Footer */}
      <span className="mt-6 text-center text-sm text-zinc-300">
        Already have an account?{' '}</span>
        <span
          onClick={()=>{
            navigate("/login")
          }
          }
          className="font-medium text-red-400 underline-offset-4 transition hover:underline"
        >
          Sign in
        </span>
      
    </div>
  )
}

export default RegisterForm

//bug- even after deleting local storage .....old ls data remains
import React from 'react'
import main_vdo from "../assets/main_bg.mp4"
import Title from '../components/Title'
import { Outlet } from 'react-router'

const AuthLayout = () => {
  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <div className="absolute inset-0 h-full w-full">
        <video
          src={main_vdo}
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative z-10 h-full w-full flex flex-row">
        <div className='h-full w-full flex justify-center items-center'>
          <Title/>
        </div>
        <div className='h-full w-full flex justify-center items-center'>
          <Outlet/>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
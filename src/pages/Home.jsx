import React, { useContext } from 'react'
import { MyShop } from '../contexts/MyContext'

const Home = () => {
  let {currentUser}=useContext(MyShop)
  console.log(currentUser)
  return (
    <div className=' relative home-container h-full w-full flex flex-col gap-6 pt-6 pl-2 pr-2 '>

      <div className='px-2 pt-2'>
        <div className='mb-2 flex items-center gap-3'>
          <span className='h-px w-8 bg-red-500' />
          <span className='text-xs font-medium uppercase tracking-[0.3em] text-zinc-400'>
            Curated Collections
          </span>
        </div>
        <h1 className='text-3xl font-semibold tracking-tight text-white sm:text-4xl'>
          Welcome back, {currentUser.name}
        </h1>
        <p className='mt-1.5 text-sm text-zinc-400'>
          Explore timeless essentials crafted across our signature categories.
        </p>
      </div>

      <div className='collage-container h-screen w-full'>
        <div className='tl p-2'>
          <div className='group relative h-full w-full cursor-pointer overflow-hidden rounded-2xl'>
            <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="fashion" className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105' />
            <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent' />
            <h2 className='absolute bottom-4 left-4 z-10 text-lg font-bold tracking-wider text-white drop-shadow'>FASHION</h2>
          </div>
        </div>

        <div className='tc p-2'>
          <div className='group relative h-full w-full cursor-pointer overflow-hidden rounded-2xl'>
            <img src="https://images.unsplash.com/photo-1548686304-89d188a80029?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="gaming" className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105' />
            <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent' />
            <h2 className='absolute bottom-4 left-4 z-10 text-lg font-bold tracking-wider text-white drop-shadow'>GAMING</h2>
          </div>
        </div>

        <div className='tr p-2'>
          <div className='group relative h-full w-full cursor-pointer overflow-hidden rounded-2xl'>
            <img src="https://plus.unsplash.com/premium_photo-1661826732309-af9cab19a951?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="sports" className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105' />
            <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent' />
            <h2 className='absolute bottom-4 left-4 z-10 text-lg font-bold tracking-wider text-white drop-shadow'>SPORTS</h2>
          </div>
        </div>

        <div className='bc p-2'>
          <div className='group relative h-full w-full cursor-pointer overflow-hidden rounded-2xl'>
            <img src="https://images.unsplash.com/photo-1644682973669-c81e90336245?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="home decor" className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105' />
            <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent' />
            <h2 className='absolute bottom-4 left-4 z-10 text-lg font-bold tracking-wider text-white drop-shadow'>HOME DECORS</h2>
          </div>
        </div>

        <div className='br p-2'>
          <div className='group relative h-full w-full cursor-pointer overflow-hidden rounded-2xl'>
            <img src="https://images.unsplash.com/photo-1605642634357-80a58f89af26?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="electronics" className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105' />
            <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent' />
            <h2 className='absolute bottom-4 left-4 z-10 text-lg font-bold tracking-wider text-white drop-shadow'>ELECTRONICS</h2>
          </div>
        </div>
      </div>
        
    </div>
  )
}

export default Home

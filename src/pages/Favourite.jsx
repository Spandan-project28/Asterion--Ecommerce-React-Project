import React, { useContext } from 'react'
import { MyShop } from '../contexts/MyContext'
import FavCard from '../components/FavCard'

const Favourite = () => {

    let{favProducts}=useContext(MyShop)

  return (
    <div className='h-full w-full flex flex-wrap gap-5 pt-4 pb-2 pl-4 pr-4'>


       {favProducts.length>0?( favProducts.map((product)=>{
            return <FavCard product={product} key={product.id}/>
        })):(<div className='h-full w-full flex justify-center items-center'>
              <div className='h-70 w-70 p-5 bg-zinc-800/50 borde-0 rounded-2xl flex justify-center items-center text-zinc-300'>
                <h1>Favourites List is Currently Empty</h1>
              </div>
        </div>
        )}


      
    </div>
  )
}

export default Favourite

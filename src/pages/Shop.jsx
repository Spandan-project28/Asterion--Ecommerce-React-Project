import React, { useContext } from 'react'
import { MyShop } from '../contexts/MyContext'
import ProductCard from '../components/ProductCard'

const Shop = () => {
  let{products,setProducts}=useContext(MyShop)
 

  return (
    <div className='h-full w-full flex flex-wrap justify-center gap-5 pt-4 pb-2'>

      {products.map((product)=>{
        return <ProductCard product={product} key={product.id} />
      })}
  
    </div>
  )
}

export default Shop

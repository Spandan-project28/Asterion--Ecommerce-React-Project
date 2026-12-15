import React, { useContext } from 'react'
import { MyShop } from '../contexts/MyContext'
import { toast, Bounce } from 'react-toastify';


const ProductCard = ({ product }) => {
  let{favProducts,setFavProducts}=useContext(MyShop)
 
  return (
    <div className="group w-full max-w-[250px] overflow-hidden rounded-xl border border-white/10 bg-zinc-900 text-white transition duration-300 hover:border-red-500/40">
      {/* Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-zinc-800 p-3">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
        />

        {/* Tag Badge */}
        <span className="absolute top-2.5 left-2.5 rounded bg-black/70 px-2 py-0.5 text-[9px] font-medium uppercase tracking-widest text-white backdrop-blur-md">
          New Drop
        </span>

        {/* Wishlist Icon */}
        <button
          type="button"
          aria-label="Add to Favourites"
          className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-zinc-300 backdrop-blur-md transition hover:bg-red-500 hover:text-white"

          onClick={()=>{
              //duplicate check to be added
            let favProductLS=[...favProducts,product]
            localStorage.setItem("favourites",JSON.stringify(favProductLS))

            setFavProducts(favProductLS)
            
          toast.success('Prduct added to Favourites', {
          position: "bottom-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
          });
          }}
        >
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </svg>
        </button>
      </div>

      {/* Product Info */}
      <div className="space-y-2.5 p-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[10px] font-medium uppercase tracking-[0.15em] text-zinc-400">
              {product.category}
            </p>

            {/* Rating */}
            <div className="flex shrink-0 items-center gap-1 text-[11px]">
              <svg
                className="h-3 w-3 fill-amber-400 text-amber-400"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="font-medium text-white">
                {product.rating?.rate}
              </span>
              <span className="text-zinc-500">({product.rating?.count})</span>
            </div>
          </div>

          <h3 className="truncate text-sm font-semibold tracking-tight text-white transition group-hover:text-red-500">
            {product.title}
          </h3>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between pt-0.5">
          <span className="text-base font-semibold text-white">
            ${product.price}
          </span>

          <button
            type="button"
            className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-wider text-white transition hover:border-red-500 hover:bg-red-500"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
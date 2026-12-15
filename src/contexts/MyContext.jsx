import { useEffect, useState } from "react";
import { createContext } from "react";
import axios from "axios";
export const MyShop=createContext()
import { ToastContainer, toast, Bounce } from 'react-toastify';

export const ContextProvider=({children})=>{


const [userList, setUserList]=useState(JSON.parse(localStorage.getItem('user'))||[])
const [recentUser,setRecentUSer]=useState({})
const [isLoggedIn, setIsLoggedIn]=useState(false)
const [currentUser,setCurrentUser]=useState({})
const [products,setProducts]=useState([])
const[favProducts,setFavProducts]=useState(JSON.parse(localStorage.getItem("favourites"))||[])

const getProductData=async()=>{
        try {
            let response= await axios.get('https://fakestoreapi.com/products')
        setProducts(response.data)
            
        } catch (error) {

            toast.error('API error', {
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
            
        }
}

useEffect(()=>{
    getProductData()
},[])




 const removeFromFav=(id)=>{

    let newFav= favProducts.filter((product)=>{
        return id!==product.id
    })

    setFavProducts(newFav)

 }

 console.log(localStorage.getItem("favourites"))

    return (
        <MyShop.Provider value={{userList, setUserList, recentUser,setRecentUSer,isLoggedIn, setIsLoggedIn,currentUser,setCurrentUser,products,setProducts,favProducts,setFavProducts,removeFromFav}}>
            {children}
            <ToastContainer />
        </MyShop.Provider>
    )

}
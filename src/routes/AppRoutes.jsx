import React from 'react'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import AuthLayout from "../layouts/AuthLayout"
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Shop from '../pages/Shop';
import About from '../pages/About';
import Favourite from '../pages/Favourite';


const AppRoutes = () => {
    let router=createBrowserRouter(
        [
            {
                path: '/',
                element: <AuthLayout/>,

                children: [
                    {
                        index: true,
                        element: <LoginForm/>
                    },
                    {
                        path: "/login",
                        element: <LoginForm/>
                    },
                    {
                        path: "/register",
                        element: <RegisterForm/>
                    }
                ]
            },


            {
                path:'/asterion',
                element:< MainLayout/>,
                children:[
                    {
                        index:true,
                        element: <Home/>
                    },
                    {
                        path:'/asterion/home',
                        element: <Home/>
                    },

                    {
                        path: '/asterion/shop',
                        element: <Shop/>
                    },

                    {
                        path: '/asterion/about',
                        element: <About/>
                    },
                    {
                        path:'/asterion/favourites',
                        element: <Favourite/>
                    }
                ]
            }
        ]
    )
  return  <RouterProvider router={router}/>
}

export default AppRoutes

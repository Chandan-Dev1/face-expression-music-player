import {createBrowserRouter} from 'react-router'
import Register from './features/auth/pages/Register'
import Login from './features/auth/pages/Login'

 export const Router= createBrowserRouter([
    {
        path:'/',
        element:<h1>home</h1>
    },
    {
        path:'/login',
        element:<Login/>
    },
    {
        path:"/register",
        element:<Register/>
    }
])
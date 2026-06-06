import React from 'react'
import { Navigate } from "react-router-dom"
import styles from "./ProtectedRoute.module.css"
const ProtectedRoute = ({children}) => {

    const currentuser = JSON.parse(
        localStorage.getItem("current_User")
    );

    if(!currentuser)
    {
    return <Navigate to="/login" />
    }
  return children
}

export default ProtectedRoute

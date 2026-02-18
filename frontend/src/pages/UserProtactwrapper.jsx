import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useContext } from 'react'
import { UserDataContext } from '../context/UserContext'

const UserProtactwrapper = ({ children }) => {
    const navigate = useNavigate()
    const token = localStorage.getItem('token')

    const [isLoading, setIsLoading] = useState(true)

    const { user, setUser } = useContext(UserDataContext)

    useEffect(() => {
        if (!token) {
            navigate('/login')
            return
        }
        axios.get(`${import.meta.env.VITE_BASE_URL}/users/profile`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then((response) => {
            if (response.status === 200) {
                setUser(response.data.user)
                setIsLoading(false)
            }
        }).catch((error) => {
            console.log(error)
            localStorage.removeItem("token")
            navigate('/login')
        })


    }, [token])

    if (isLoading) {
        return <div>Loading...</div>
    }

    return <>{children}</>;
}

export default UserProtactwrapper
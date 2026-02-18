import React, { useEffect, useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { CaptainDataContext } from '../context/CaptainContext'

const CaptainProtactwrapper = ({ children }) => {
    const token = localStorage.getItem('token')
    const [isLoading, setIsLoading] = useState(true)
    const navigate = useNavigate()

    const { setCaptain } = useContext(CaptainDataContext)

    useEffect(() => {
        if (!token) {
            navigate('/captain-login')
            return
        }

        axios.get(`${import.meta.env.VITE_BASE_URL}/captains/profile`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then((response) => {
            if (response.status === 200) {
                console.log("Profile Data Successfully Fetched:", response.data.captain);
                setCaptain(response.data.captain)
                setIsLoading(false)
            }
        }).catch((error) => {
            console.log(error)
            localStorage.removeItem("token")
            navigate('/captain-login')
        })
    }, [token])

    if (isLoading) {
        return <div>Loading...</div>
    }

    return <>{children}</>;
}

export default CaptainProtactwrapper
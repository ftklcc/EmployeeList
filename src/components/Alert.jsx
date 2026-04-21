import React from 'react'
import '../css/Alert.css'
import { useSelector } from 'react-redux'

const Alert = () => {
    const { msg, type } = useSelector(state => state.alert)
    return (
        <div className={` alert alert-${type} `} >
            <span>{msg}  </span>
        </div>
    )
}

export default Alert
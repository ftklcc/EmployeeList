import React from 'react'
import { useDispatch } from 'react-redux'
import { hideAlert, showAlert } from '../app/alertSlice'

const useAlert = () => {
    const dispatch = useDispatch()

    const triggerAlert = (msg, type = 'info', duration = 3000) => {
        dispatch(showAlert({ msg, type }))

        setTimeout(() => {
            dispatch(hideAlert())
        }, duration)
    }
    return { triggerAlert };
}

export default useAlert
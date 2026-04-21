import { useDispatch, useSelector } from 'react-redux'
import '../css/FormEmployee.css'
import { X } from 'lucide-react'
import { addEmployee, closeModal, updateEmployee } from '../app/employeeSlice'
import { useEffect, useState } from 'react'
import useAlert from '../hooks/useAlert'


const FormEmployee = () => {
    const { isOpen, selectedEmployee } = useSelector(state => state.employee)
    const dispatch = useDispatch()

    // ALERT HOOKS
    const { triggerAlert } = useAlert()
    // DEFAULT empty form state
    const formState = { name: "", email: "", phone: "", position: "", salary: "" }
    const [form, setForm] = useState(formState)

    //Handle Input changes dynamically
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }))
    }
    const clearInput = () => setForm(formState)

    //Effect to populate form when editing or clear when creating
    useEffect(() => {
        if (selectedEmployee) {
            setForm(selectedEmployee)
        } else {
            setForm(formState)
        }
    }, [selectedEmployee])
    //Final validation and dispatch logic
    const handleSubmit = (e) => {
        e.preventDefault()

        //Simple validation check
        if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
            triggerAlert('Ad-Soyad, email ve telefon zorunludur', 'error')
            return;
        }

        //Trigger update action
        if (selectedEmployee) {
            dispatch(updateEmployee({
                id: selectedEmployee.id,
                data: form
            }))
            triggerAlert('Çalışan Güncellendi', 'success')
        }
        //Trigger add action
        else {
            dispatch(addEmployee(form))
            triggerAlert('Yeni Çalışan Eklendi', 'success')
        }

        // Reset and close modal after success
        clearInput()
        dispatch(closeModal())
    }



    return (
        <section className={`form__modal-container ${isOpen ? 'active' : ''}`} >
            <article className='form__modal'>
                <div className='form__top'>
                    {/* Dynamic Title based on mode */}
                    {
                        selectedEmployee
                            ? <h2>Kaydı Güncelle</h2>
                            : <h2>Yeni Kayıt Oluştur</h2>
                    }
                    <X onClick={() => dispatch(closeModal())} className='close__icon' />
                </div>
                {/* Form Input Groups */}
                <form className='form' onSubmit={handleSubmit}  >
                    {/* FULL NAME --------------------------------------------------------------------------------*/}
                    <div className='form__group'>
                        <label htmlFor='name' className='form__label'>Ad Soyad</label>
                        <input
                            type='text'
                            id='name'
                            name='name'
                            className='form__input'
                            placeholder='Örn: Fuat Kılıç'
                            value={form.name}
                            onChange={handleChange}
                        />
                    </div>
                    {/* EMAİL --------------------------------------------------------------------------------*/}
                    <div className='form__group'>
                        <label htmlFor='email' className='form__label'>
                            E-posta Adresi
                        </label>
                        <input
                            type='email'
                            id='email'
                            name='email'
                            className='form__input'
                            placeholder='fuat@gmail.com'
                            value={form.email}
                            onChange={handleChange}
                        />
                    </div>
                    {/* PHONE --------------------------------------------------------------------------------*/}
                    <div className='form__group'>
                        <label htmlFor='phone' className='form__label'>Telefon</label>
                        <input
                            type='tel'
                            id='phone'
                            name='phone'
                            className='form__input'
                            placeholder='Örn: 05343122415'
                            value={form.phone}
                            onChange={handleChange}
                        />
                    </div>
                    {/* POSITION --------------------------------------------------------------------------------*/}
                    <div className='form__group'>
                        <label htmlFor='position' className='form__label'>Pozisyon</label>
                        <input
                            type='text'
                            id='position'
                            name='position'
                            className='form__input'
                            placeholder='Örn: Devops'
                            value={form.position}
                            onChange={handleChange}
                        />
                    </div>
                    {/* Salary --------------------------------------------------------------------------------*/}
                    <div className='form__group'>
                        <label htmlFor='salary' className='form__label'>Maaş</label>
                        <input
                            type='number'
                            id='salary'
                            name='salary'
                            className='form__input'
                            placeholder='Örn: 45.000'
                            value={form.salary}
                            onChange={handleChange}
                        />
                    </div>
                    <div className='form__actions'>
                        <button onClick={() => dispatch(closeModal())} type='button' className='form__cancel'>İptal</button>
                        {/* Dynamic Action Button */}
                        {selectedEmployee
                            ? (
                                <button type='submit' className='form__update' >
                                    Güncelle
                                </button>
                            ) : (
                                <button type='submit' className='form__register' >
                                    Kayıt Et
                                </button>
                            )
                        }
                    </div>
                </form>
            </article>
        </section>
    )
}

export default FormEmployee
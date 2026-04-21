import React, { useEffect, useState } from 'react'
import '../css/DashBoard.css'
import { useDispatch, useSelector } from 'react-redux'
import { deleteEmployee, openModal, setSearchTerm, setSelectedEmployee, setSortBy } from '../app/employeeSlice'
import Alert from './Alert'
import useAlert from '../hooks/useAlert'



const BodyEmployee = () => {
    const dispatch = useDispatch()
    const { employees, searchTerm, sortBy } = useSelector(state => state.employee)
    // SHOW ALERT HOOKS
    const { triggerAlert } = useAlert()

    // Sync local state with redux searchTerm for debouncing
    const [searchValue, setSearchValue] = useState(searchTerm)

    //Debounce effect to delay Redux
    // arama yaparken gecikme ekleme yapılarak performans artışı sağlanması
    useEffect(() => {
        const timer = setTimeout(() => {
            dispatch(setSearchTerm(searchValue))
        }, 500)
        // clear timeout on every keystroke
        return () => clearTimeout(timer)
    }, [searchValue, dispatch])

    //Format number to TRY currency
    const formatSalary = (amount) => {
        return new Intl.NumberFormat('tr-TR', {
            style: 'currency',
            currency: 'TRY',
            minimumFractionDigits: 0
        }).format(amount)
    }

    //Filter list based on the searchTerm
    let filteredEmployee = employees.filter(emp => {
        let term = searchTerm.toLowerCase()
        return (
            emp.name.toLowerCase().includes(term) ||
            emp.email.toLowerCase().includes(term) ||
            emp.position.toLowerCase().includes(term)
        )

    })
    // Edit employee handlers
    const editEmployee = (emp) => {
        dispatch(setSelectedEmployee(emp))
        dispatch(openModal())

    }
    // Delete employee handlers
    const removeEmployee = (id) => {
        dispatch(deleteEmployee(id))
        triggerAlert('Çalışan Bilgisi silindi', 'error')
    }
    //Sort the filtered list by salary
    if (sortBy === 'salary-low') {
        filteredEmployee = [...filteredEmployee].sort((a, b) => a.salary - b.salary)
    } else if (sortBy === 'salary-high') {
        filteredEmployee = [...filteredEmployee].sort((a, b) => b.salary - a.salary)
    }

    return (
        <>
            <header className='mx-auto'>
                <div className="header__top">
                    <h1>Çalışan Listesi</h1>
                    <p>Redux Toolkit ile Çalışan litesi</p>
                </div>
                <div className='header__bot'>

                    {/* Search Input */}
                    <input
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        type="text"
                        placeholder='Personel Ara... İsim/Soyisim, Email, Pozisyon'
                    />

                    {/* Sort Dropdown */}
                    <select className='filter-select' value={sortBy} onChange={(e) => dispatch(setSortBy(e.target.value))}  >
                        <option value="default">Varsayılan</option>
                        <option value="salary-low">Maaş: Düşükten Yükseğe</option>
                        <option value="salary-high">Maaş: Yüksekten Düşüğe</option>
                    </select>
                    <button onClick={() => dispatch(openModal())}  >Personel Ekle</button>
                </div>
            </header>
            <Alert />
            <main className="table-card mx-auto">
                <section className="table-scroll-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Ad-Soyad</th>
                                <th>Email</th>
                                <th>Telefon</th>
                                <th>Pozisyon</th>
                                <th>Maaş (TL)</th>
                                <th>Eylemler</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* Map through the processed list */}
                            {filteredEmployee.map(emp => (
                                <tr key={emp.id} >
                                    <td><span className="user-name">{emp.name}</span></td>
                                    <td>{emp.email} </td>
                                    <td>{emp.phone}  </td>
                                    <td>{emp.position}</td>
                                    <td>{formatSalary(emp.salary)} </td>
                                    <td>
                                        <div className='table__actions'>
                                            <button
                                                className='btn__edit'
                                                onClick={() => editEmployee(emp)}
                                            >
                                                güncelle
                                            </button>
                                            <button onClick={() => removeEmployee(emp.id)} className='btn__delete'>sil</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
                <div className="table-footer">
                    Toplam Çalışan Sayısı : {filteredEmployee.length}
                </div>
            </main>
        </>
    )
}

export default BodyEmployee
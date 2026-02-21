import { useDispatch } from 'react-redux'
import styles from './layout.module.css'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getRecords } from '../../redux/slices/recordSlice'
import CameModal from '../../components/CameModal/CameModal'
import { getService } from '../../redux/slices/servicesSlice'
import logo from '../../../public/school-logo.png'
import { getReviews } from '../../redux/slices/reviewsSlice'
import { getNews } from '../../redux/slices/newsSlice'
import { getDoctors } from '../../redux/slices/doctorsSlice'

function Layout() {
    const [modal, setModal] = useState(false)
    const [burger, setBurger] = useState(false)
    const [role, setRole] = useState(localStorage.getItem('authRole')) // ✅ реактивно

    const dispatch = useDispatch()
    const navigate = useNavigate()

    useEffect(() => {
        dispatch(getRecords())
        dispatch(getService())
        dispatch(getDoctors())
        dispatch(getReviews())
        dispatch(getNews())
    }, [dispatch])

    useEffect(() => {
        burger ? (document.body.style.overflow = 'hidden') : (document.body.style.overflow = '')
    }, [burger])

    // ✅ чтобы надпись менялась после логина/логаута (когда localStorage меняется)
    useEffect(() => {
        const syncRole = () => setRole(localStorage.getItem('authRole'))
        window.addEventListener('storage', syncRole)

        // на случай, если логин происходит в этом же окне (storage может не сработать)
        const interval = setInterval(syncRole, 500)

        return () => {
            window.removeEventListener('storage', syncRole)
            clearInterval(interval)
        }
    }, [])

    const handleCabinetClick = (e) => {
        // ✅ чтобы никакие NavLink/overlay не съедали клик
        e.preventDefault()
        e.stopPropagation()

        const currentRole = localStorage.getItem('authRole')

        if (currentRole === 'admin') navigate('/admin')
        else if (currentRole === 'teacher') navigate('/teacher')
        else setModal(true)
    }

    return (
        <>
            <div className="container">
                <nav className={styles.navbar}>
                    <div className={styles.left}>
                        <NavLink className={styles.logo} to='/'>
                            <h1>ШКОЛА №125</h1>
                            {/* <div className={styles.logoImg}><img src={logo} alt="logo" /></div>
                            <h1><span>SCHOOL</span></h1> */}
                        </NavLink>
                    </div>

                    <div className={styles.info}>
                        <ul>
                            <li><NavLink to='/' className={({ isActive }) => (isActive ? styles.active : '')}>Главная</NavLink></li>
                            <li><NavLink to='/shedules' className={({ isActive }) => (isActive ? styles.active : '')}>Расписания</NavLink></li>
                            <li><NavLink to='/teachers' className={({ isActive }) => (isActive ? styles.active : '')}>Учителя</NavLink></li>
                            <li><NavLink to='/news' className={({ isActive }) => (isActive ? styles.active : '')}>Новости</NavLink></li>
                            <li><NavLink to='/umk' className={({ isActive }) => (isActive ? styles.active : '')}>УМК</NavLink></li>
                        </ul>

                        <div>
                            <button
                                type="button"
                                className={styles.adminBtn}
                                onClick={handleCabinetClick}
                            >
                                {role ? 'Личный кабинет' : 'Вход'}
                            </button>
                        </div>

                        <div className={styles.burger}>
                            <div onClick={() => setBurger(!burger)} className={styles.burgerBtn}>
                                <p className={burger ? styles.close : ''}></p>
                            </div>
                        </div>
                    </div>
                </nav>
                {burger && (
                    <div className={styles.burgerContent}>
                        <div className={styles.tel}><a href='tel:+996705889889'>+996 705 889 889</a></div>

                        <ul>
                            <li><NavLink onClick={() => setBurger(false)} to='/' className={({ isActive }) => (isActive ? styles.active : '')}>Главная</NavLink></li>
                            <li><NavLink onClick={() => setBurger(false)} to='/shedules' className={({ isActive }) => (isActive ? styles.active : '')}>Расписания</NavLink></li>
                            <li><NavLink onClick={() => setBurger(false)} to='/teachers' className={({ isActive }) => (isActive ? styles.active : '')}>Учителя</NavLink></li>
                            <li><NavLink onClick={() => setBurger(false)} to='/news' className={({ isActive }) => (isActive ? styles.active : '')}>Новости</NavLink></li>
                            <li><NavLink to='/umk' className={({ isActive }) => (isActive ? styles.active : '')}>УМК</NavLink></li>

                            <div>
                                <button
                                    type="button"
                                    className={styles.adminBtn}
                                    onClick={(e) => {
                                        setBurger(false)
                                        handleCabinetClick(e)
                                    }}
                                >
                                    {role ? 'Личный кабинет' : 'Вход'}
                                </button>
                            </div>
                        </ul>

                        <p className={styles.workTime}>Время работы: <span>ПН-ПТ: с 8:00 до 17:00</span></p>
                    </div>
                )}

                {modal && <CameModal setModal={setModal} />}
            </div>

            <div className="outlet">
                <Outlet />
            </div>
        </>
    )
}

export default Layout
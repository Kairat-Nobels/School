import { NavLink } from 'react-router-dom'
import styles from './footer.module.css'

import logo from '../../../public/school-logo.png'
import tel from '../../assets/images/call.png'
import whats from '../../assets/images/whatsApp.png'
import insta from '../../assets/images/Instagram.png'
import faceBookicon from '../../assets/images/faceBookicon.png'

import Modal from '../Modal/Modal'
import { useState } from 'react'

function Footer() {
    const [modal, setModal] = useState(false)

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.inner}>
                    <NavLink className={styles.logo} to="/">
                        <div className={styles.logoText}>
                            <div className={styles.logoTitle}>Школа №125</div>
                            <div className={styles.logoSub}>Ваш путь к знаниям и успеху</div>
                        </div>
                    </NavLink>

                    <div className={styles.center}>
                        <div className={styles.workTime}>
                            Время работы: <span>ПН–ПТ: 8:00 – 17:00</span>
                        </div>

                        <div className={styles.tel}>
                            <img className={styles.telIcon} src={tel} alt="tel" />
                            <a href="tel:+996508141312">+996 508 141 312</a>
                        </div>
                    </div>

                    <div className={styles.right}>
                        <ul className={styles.socials}>
                            <li>
                                <a target="_blank" rel="noreferrer" href="https://www.facebook.com/">
                                    <img src={faceBookicon} alt="facebook" />
                                </a>
                            </li>
                            <li>
                                <a target="_blank" rel="noreferrer" href="https://www.instagram.com/">
                                    <img src={insta} alt="instagram" />
                                </a>
                            </li>
                            <li>
                                <a target="_blank" rel="noreferrer" href="https://wa.me/996508141312">
                                    <img src={whats} alt="whatsapp" />
                                </a>
                            </li>
                        </ul>

                        <button onClick={() => setModal(true)} className={styles.ctaBtn}>
                            Оставить заявку
                        </button>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <span>© {new Date().getFullYear()} Школа №125</span>
                    <span className={styles.dot}>•</span>
                    <span>Все права защищены</span>
                </div>

                {modal && <Modal setModal={setModal} />}
            </div>
        </footer>
    )
}

export default Footer
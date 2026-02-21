import styles from './homePage.module.css'
import { useSelector } from 'react-redux'
import HomeCards from '../../components/HomeCards/HomeCards'
import SwipperSlider from '../../components/SwipperSlider/SwipperSlider'
import Footer from '../../components/Footer/Footer'
import { useEffect, useMemo, useState } from 'react'
import ReviewModal from '../../components/ReviewModal/ReviewModal'
import { NavLink } from 'react-router-dom'

function HomePage() {
  const { reviews } = useSelector(state => state.reviewsReducer)
  const { news } = useSelector(state => state.newsReducer) // ✅ новости
  const { doctors } = useSelector(state => state.doctorsReducer) // ✅ учителя
  const { records } = useSelector(state => state.recordReducer || {}) // ✅ объявления (если есть)

  const [reviewModal, setReviewModal] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const newsPreview = useMemo(() => (Array.isArray(news) ? news.slice(0, 3) : []), [news])
  const teachersPreview = useMemo(() => (Array.isArray(doctors) ? doctors.slice(0, 3) : []), [doctors])

  // объявления: если есть records — берём первые 3, иначе статик
  const announcements = useMemo(() => {
    if (Array.isArray(records) && records.length) return records.slice(0, 3)
    return [
      { id: 1, title: 'Родительское собрание', date: '20 апреля в 18:00' },
      { id: 2, title: 'Начало весенних каникул', date: 'с 25 марта' },
      { id: 3, title: 'Запись в летний лагерь открыта', date: '' },
    ]
  }, [records])

  return (
    <>
      {/* HERO */}
      <section className={styles.heroBanner}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>Частная школа • Бишкек</div>

            <h1>
              ДОБРО ПОЖАЛОВАТЬ<br />
              в Школу №125
            </h1>

            <p>Ваш путь к знаниям и успеху</p>

            <div className={styles.heroActions}>
              <a href="#about" className={styles.heroBtn}>УЗНАТЬ ПОДРОБНЕЕ</a>
              <a href="#contacts" className={styles.heroBtnOutline}>КОНТАКТЫ</a>
            </div>
          </div>

          <div className={styles.heroStats}>
            <div className={styles.statCard}>
              <div className={styles.statNum}>0–11</div>
              <div className={styles.statText}>классы обучения</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNum}>IT + EN</div>
              <div className={styles.statText}>современный фокус</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNum}>ПН–ПТ</div>
              <div className={styles.statText}>8:00 – 17:00</div>
            </div>
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section id="about" className={styles.advantages}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>Наши преимущества</h2>
          <p className={styles.sectionSub}>
            Всё, что важно родителям и ученикам — в одном месте.
          </p>
        </div>

        <div className={styles.advList}>
          <div className={styles.advItem}>
            <span className={styles.advIcon}>🎓</span>
            <h3>Опытные педагоги</h3>
            <p>Профессиональная команда с большим опытом работы</p>
          </div>

          <div className={styles.advItem}>
            <span className={styles.advIcon}>🏫</span>
            <h3>Инфраструктура</h3>
            <p>Уютные классы, лаборатории и спортивные зоны</p>
          </div>

          <div className={styles.advItem}>
            <span className={styles.advIcon}>📚</span>
            <h3>Углублённое обучение</h3>
            <p>Развитие мышления и творческих навыков</p>
          </div>

          <div className={styles.advItem}>
            <span className={styles.advIcon}>🌐</span>
            <h3>Языки и IT</h3>
            <p>Английский и современные технологии в программе</p>
          </div>
        </div>
      </section>

      {/* ✅ НОВОСТИ + ОБЪЯВЛЕНИЯ (как на макете) */}
      <section className={styles.newsBlock}>
        <div className={styles.newsWrap}>
          <div className={styles.newsLeft}>
            <div className={styles.blockTitle}>Последние новости</div>

            <div className={styles.newsGrid}>
              {newsPreview.length ? (
                newsPreview.map(n => (
                  <div key={n.id} className={styles.newsCard}>
                    <div className={styles.newsImg}>
                      <img src={n.image} alt={n.title} />
                    </div>
                    <div className={styles.newsBody}>
                      <div className={styles.newsName}>{n.title}</div>
                      <NavLink to="/news" className={styles.newsBtn}>Подробнее</NavLink>
                    </div>
                  </div>
                ))
              ) : (
                <div className={styles.noReviews}>Пока нет новостей.</div>
              )}
            </div>

            <div className={styles.moreRow}>
              <NavLink to="/news" className={styles.moreLink}>Смотреть все новости →</NavLink>
            </div>
          </div>

          <div className={styles.newsRight}>
            <div className={styles.blockTitle}>Объявления</div>

            <div className={styles.annBox}>
              {announcements.map(a => (
                <div key={a.id} className={styles.annItem}>
                  <div className={styles.annIcon} />
                  <div>
                    <div className={styles.annTitle}>{a.title}</div>
                    {a.date ? <div className={styles.annDate}>{a.date}</div> : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ✅ ПРЕПОДАВАТЕЛИ (превью 3) */}
      <section className={styles.teachersBlock}>
        <div className={styles.teachersHead}>
          <h2 className={styles.sectionTitle} style={{ marginBottom: 0 }}>Наши преподаватели</h2>
          <NavLink to="/teachers" className={styles.moreLink}>Смотреть всех →</NavLink>
        </div>

        <div className={styles.teachersGrid}>
          {teachersPreview.length ? (
            teachersPreview.map(t => (
              <div key={t.id} className={styles.teacherCard}>
                <div className={styles.teacherImg}>
                  <img src={t.img} alt={t.name} />
                </div>
                <div className={styles.teacherBody}>
                  <div className={styles.teacherName}>{t.name}</div>
                  <div className={styles.teacherSub}>{t.subject}</div>
                </div>
              </div>
            ))
          ) : (
            <div className={styles.noReviews}>Пока нет учителей.</div>
          )}
        </div>
      </section>

      {/* PROGRAMS */}
      <section className={styles.servicesSection}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>
            Почему заботливые родители выбирают Школу №125?
          </h2>
          <p className={styles.sectionSub}>
            Направления обучения и особенности программы.
          </p>
        </div>

        <HomeCards />
      </section>

      {/* REVIEWS */}
      <section className={styles.reviewsSection}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>Отзывы родителей и учеников</h2>
          <p className={styles.sectionSub}>Нам важно мнение — оно помогает становиться лучше.</p>
        </div>

        {reviews?.length > 0 ? (
          <SwipperSlider items={reviews} />
        ) : (
          <div className={styles.noReviews}>Пока нет отзывов.</div>
        )}
      </section>

      {/* CONTACTS */}
      <section id="contacts" className={styles.contactsSection}>
        <div className={styles.contactsContent}>
          <div className={styles.contactsInfo}>
            <h2>Контакты</h2>
            <p>г. Бишкек, улица Малабая Джунусалиева, 177/1</p>
            <p>Телефон: <a href="tel:+996508141312">+996 508 141 312</a></p>
            <p>Email: <a href="mailto:intellect.school.bishkek@gmail.com">intellect.school.bishkek@gmail.com</a></p>
            <p>Время работы: ПН–ПТ: 8:00 – 17:00</p>
          </div>

          <button className={styles.reviewBtn} onClick={() => setReviewModal(true)}>
            Оставить отзыв
          </button>
        </div>

        <div className={styles.contactsMap}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1462.753667523366!2d74.57973568864475!3d42.84101963019988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389ec9c326c2b4c9%3A0xc1ef280fbd32f6d7!2zUkhSSis2NkMsINCR0LjRiNC60LXQug!5e0!3m2!1sru!2skg!4v1747501830352!5m2!1sru!2skg"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="map"
          />
        </div>
      </section>

      {reviewModal && <ReviewModal setModal={setReviewModal} />}
      <Footer />
    </>
  )
}

export default HomePage

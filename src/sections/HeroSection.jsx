import { useState } from 'react'
import { motion } from 'motion/react'
import { A11y, Keyboard, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import ArrowIcon from '../components/ArrowIcon.jsx'
import Eyebrow from '../components/Eyebrow.jsx'
import heroSlides from '../data/heroSlides.js'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="hero" id="top" aria-label="모퉁이 커피 소개">
      <Swiper
        className="hero-swiper"
        modules={[A11y, Keyboard, Navigation, Pagination]}
        onSwiper={(swiper) => setActiveIndex(swiper.realIndex)}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        loop
        keyboard={{ enabled: true, onlyInViewport: true }}
        navigation
        pagination={{ clickable: true }}
        a11y={{
          enabled: true,
          prevSlideMessage: '이전 화면',
          nextSlideMessage: '다음 화면',
          paginationBulletMessage: '{{index}}번째 화면으로 이동',
        }}
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={slide.eyebrow}>
            <article className="hero-slide">
              <motion.div
                className="hero-copy"
                animate={
                  activeIndex === index
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 16 }
                }
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <Eyebrow>{slide.eyebrow}</Eyebrow>
                <h1>
                  {slide.title}
                  <br />
                  <em>{slide.highlight}</em>
                </h1>
                <p className="hero-description">
                  {slide.description}
                  <br className="desktop-break" /> {slide.descriptionSecond}
                </p>
                <div className="hero-actions">
                  <a className="button button-dark" href={slide.primaryHref}>
                    {slide.primaryLabel} <ArrowIcon />
                  </a>
                  <a className="text-link" href={slide.secondaryHref}>
                    {slide.secondaryLabel}
                  </a>
                </div>
                <div className="hero-note">
                  <span className="note-line" />
                  <span>{slide.note}</span>
                </div>
              </motion.div>

              <div className="hero-visual">
                <motion.img
                  className="hero-image"
                  src={slide.image}
                  alt={slide.imageAlt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  initial={{ scale: 1.045 }}
                  animate={{ scale: activeIndex === index ? 1 : 1.04 }}
                  whileHover={{ scale: 1.045 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="image-caption">
                  <span className="caption-number">
                    {String(index + 1).padStart(2, '0')} / 04
                  </span>
                  <span>{slide.caption}</span>
                </div>
                <div className="round-stamp">
                  <span>{slide.stampTop}</span>
                  <strong>
                    {slide.stampLine1}
                    <br />
                    {slide.stampLine2}
                  </strong>
                  <span>{slide.stampBottom}</span>
                </div>
              </div>
              <div className="hero-side-label" aria-hidden="true">
                COFFEE · PEOPLE · PLACE
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

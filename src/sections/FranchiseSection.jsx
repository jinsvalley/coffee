import { motion } from 'motion/react'
import ArrowIcon from '../components/ArrowIcon.jsx'
import Eyebrow from '../components/Eyebrow.jsx'

export default function FranchiseSection() {
  return (
    <section className="franchise section-wrap" id="franchise">
      <motion.div
        className="franchise-visual"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.img
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85"
          alt="따뜻한 조명과 나무 가구가 있는 카페 공간"
          loading="lazy"
          initial={{ opacity: 0.8, scale: 1.08 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <span className="visual-label">A PLACE TO COME BACK TO</span>
      </motion.div>
      <motion.div
        className="franchise-copy"
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <Eyebrow>WITH OUR PARTNERS</Eyebrow>
        <h2>
          당신의 동네에
          <br />
          <em>모퉁이를 열어보세요.</em>
        </h2>
        <p>
          오래 사랑받는 동네 카페를 함께 만들어갈 좋은 파트너를 기다립니다.
        </p>
        <a className="button button-light" href="mailto:hello@motungicoffee.kr">
          가맹 상담 문의하기 <ArrowIcon />
        </a>
        <span className="franchise-footnote">
          상담 시간 평일 09:00 — 18:00
        </span>
      </motion.div>
    </section>
  )
}

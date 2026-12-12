import { motion } from 'motion/react'
import PromiseCard from '../components/PromiseCard.jsx'
import Eyebrow from '../components/Eyebrow.jsx'
import { promises } from '../data/siteContent.js'

export default function StorySection() {
  return (
    <motion.section
      className="story section-wrap"
      id="story"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.16 } },
      }}
    >
      <motion.div
        className="section-heading"
        variants={{
          hidden: { opacity: 0, y: 28 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
          },
        }}
      >
        <Eyebrow>OUR LITTLE PROMISE</Eyebrow>
        <h2>
          모퉁이에서 시작되는
          <br />
          <em>좋은 하루의 습관.</em>
        </h2>
      </motion.div>
      <motion.div
        className="story-content"
        variants={{
          hidden: { opacity: 0, y: 28 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
          },
        }}
      >
        <p className="story-description">
          커피 한 잔이 하루를 바꾸기도 하니까요.
          <br />
          좋은 재료와 정직한 마음으로, 누구나 편하게 들를 수 있는 동네의
          작은 쉼표를 만듭니다.
        </p>
        <div className="promise-grid">
          {promises.map((item) => (
            <PromiseCard item={item} key={item.number} />
          ))}
        </div>
      </motion.div>
    </motion.section>
  )
}

import { motion } from 'motion/react'
import MenuCard from '../components/MenuCard.jsx'
import Eyebrow from '../components/Eyebrow.jsx'
import menuItems from '../data/menuItems.js'

export default function MenuSection() {
  return (
    <motion.section
      className="menu-section"
      id="menu"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }}
    >
      <div className="section-wrap">
        <motion.div
          className="menu-heading"
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          <div>
            <Eyebrow>MADE WITH CARE</Eyebrow>
            <h2>
              매일 생각나는 <em>한 잔.</em>
            </h2>
          </div>
          <p>
            좋은 재료와 작은 정성을 더해
            <br />
            매장에서 매일 준비합니다.
          </p>
        </motion.div>
        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <MenuCard item={item} index={index} key={item.name} />
          ))}
        </div>
      </div>
    </motion.section>
  )
}

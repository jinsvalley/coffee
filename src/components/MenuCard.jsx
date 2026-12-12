import { motion } from 'motion/react'
import ArrowIcon from './ArrowIcon.jsx'

export default function MenuCard({ item, index }) {
  return (
    <motion.article
      className="menu-card"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -7, transition: { type: 'spring', stiffness: 300, damping: 24 } }}
    >
      <motion.a
        className="menu-image-link"
        href="#franchise"
        aria-label={`${item.name} 자세히 보기`}
        whileHover="hover"
      >
        <motion.img
          src={item.image}
          alt={item.name}
          loading="lazy"
          variants={{ hover: { scale: 1.045 } }}
          initial={{ opacity: 0.8, scale: 1.08 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <span className="menu-tag">{item.tag}</span>
        <span className="menu-arrow">
          <ArrowIcon />
        </span>
      </motion.a>
      <div className="menu-card-copy">
        <div className="menu-card-title">
          <h3>{item.name}</h3>
          <span>0{index + 1}</span>
        </div>
        <p className="menu-english">{item.english}</p>
        <p className="menu-description">{item.description}</p>
      </div>
    </motion.article>
  )
}

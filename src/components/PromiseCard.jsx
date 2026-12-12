import { motion } from 'motion/react'

export default function PromiseCard({ item }) {
  return (
    <motion.article
      className="promise-card"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 320, damping: 22 } }}
    >
      <span className="promise-index">{item.number}</span>
      <div className={`promise-icon ${item.iconClass}`} aria-hidden="true">
        {item.icon}
      </div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </motion.article>
  )
}

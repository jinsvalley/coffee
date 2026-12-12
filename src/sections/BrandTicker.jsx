import { motion } from 'motion/react'
import { brandValues } from '../data/siteContent.js'

export default function BrandTicker() {
  return (
    <div className="ticker" aria-label="모퉁이 커피 브랜드 가치">
      <motion.div
        className="ticker-track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
      >
        {[false, true].map((isDuplicate) => (
          <div
            className="ticker-group"
            aria-hidden={isDuplicate || undefined}
            key={String(isDuplicate)}
          >
            {brandValues.map((value) => (
              <span className="ticker-item" key={value}>
                {value}
                <i aria-hidden="true">✳</i>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

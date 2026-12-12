import { useState } from 'react'
import { motion } from 'motion/react'
import { navigationLinks } from '../data/siteContent.js'
import ArrowIcon from './ArrowIcon.jsx'
import BrandLogo from './BrandLogo.jsx'

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <motion.header
      className="site-header"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="header-inner">
        <BrandLogo onClick={closeMenu} />
        <motion.button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          whileTap={{ scale: 0.92 }}
        >
          <span />
          <span />
        </motion.button>
        <nav
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="주요 메뉴"
        >
          {navigationLinks.map(({ href, label }) => (
            <motion.a
              href={href}
              key={href}
              onClick={closeMenu}
              whileHover={{ y: -2 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            >
              {label}
            </motion.a>
          ))}
          <motion.a
            className="nav-contact"
            href="#franchise"
            onClick={closeMenu}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            창업 문의 <ArrowIcon />
          </motion.a>
        </nav>
      </div>
    </motion.header>
  )
}

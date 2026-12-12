export default function BrandLogo({ footer = false, onClick }) {
  return (
    <a
      className={`brand${footer ? ' brand-footer' : ''}`}
      href="#top"
      aria-label="모퉁이 커피 홈"
      onClick={onClick}
    >
      <span className="brand-mark" aria-hidden="true">
        ㅁ
      </span>
      <span className="brand-name">
        모퉁이<span>커피</span>
      </span>
    </a>
  )
}

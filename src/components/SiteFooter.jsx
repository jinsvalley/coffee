import BrandLogo from './BrandLogo.jsx'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <BrandLogo footer />
        <a className="back-top" href="#top">
          BACK TO TOP ↑
        </a>
      </div>
      <div className="footer-bottom">
        <p>좋은 하루의 모퉁이, 모퉁이커피</p>
        <p>© 2026 MOTUNGI COFFEE. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  )
}

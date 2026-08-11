import "./globals.css";
import Link from 'next/link';

export const metadata = {
  title: "Vape Shop Mumbai | Buy Disposable Vapes, Elf Bar & Nic Salts Online",
  description: "Buy premium disposable vapes, pod kits, nic salts, e-liquids, and vape accessories from Vape Shop Mumbai. Shop top brands like Elf Bar, IGET, Nasty and Terra with fast delivery across Mumbai. Order online today.",
  keywords: "vape shop mumbai, disposable vapes mumbai, elf bar mumbai, iget vape mumbai, nic salts mumbai, buy vapes online mumbai",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="top-bar">
          <span>Order Only on WhatsApp - +91 93943 09383</span>
        </div>

        <header className="main-header" id="header">
          <div className="header-container">
            <input type="checkbox" id="nav-toggle" className="nav-toggle" />
            
            <div className="logo">
              <Link href="/">
                <img src="/assets/img_1.jpg" alt="Vape Shop Mumbai Logo" />
              </Link>
            </div>
            
            <nav className="nav-links">
              <Link href="/" className="active">HOME</Link>
              <Link href="/shop">SHOP ALL</Link>
              <Link href="/shop?category=ELF+BAR+VAPE">ELF BAR</Link>
              <Link href="/shop?category=IGET+VAPE">IGET VAPE</Link>
              <Link href="/shop?category=NIC+SALTS+VAPE">NIC SALTS</Link>
              <Link href="/shop?category=TERRA">TERRA</Link>
              <Link href="#">ABOUT US</Link>
            </nav>

            <div className="header-icons">
              <button aria-label="Search">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </button>
              <button aria-label="User Account">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </button>
              <button aria-label="Shopping Cart" className="cart-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                <span className="cart-count">0</span>
              </button>
              
              <label htmlFor="nav-toggle" className="nav-toggle-label">
                <span></span>
                <span></span>
                <span></span>
              </label>
            </div>
          </div>
        </header>

        {children}

        <footer className="footer">
          <div className="container footer-grid">
            <div className="footer-col">
              <h4>Contact Us</h4>
              <p style={{color: '#aaa', fontSize: '0.9rem', lineHeight: '1.6'}}>Mumbai, Maharashtra, India</p>
              <a href="mailto:d69344667@gmail.com" style={{color: '#aaa', fontSize: '0.9rem'}}>d69344667@gmail.com</a>
              <a href="https://wa.me/919394309383" style={{color: '#aaa', fontSize: '0.9rem'}}>+91 93943 09383</a>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <Link href="/">Home</Link>
              <Link href="/shop">Shop All</Link>
              <Link href="#">About Us</Link>
              <Link href="#">Contact</Link>
            </div>
            <div className="footer-col">
              <h4>Help</h4>
              <Link href="#">Privacy Policy</Link>
              <Link href="#">Refund Policy</Link>
              <Link href="#">Shipping Policy</Link>
              <Link href="#">Terms of Service</Link>
            </div>
          </div>
          <div className="footer-bottom container">
            <p>&copy; 2026 Vape Shop Mumbai. All rights reserved.</p>
            <Link href="#" className="footer-bottom-link">Terms and Policies</Link>
          </div>
          <div className="footer-logo-bar">
            <div className="container">
              <img src="/assets/img_1.jpg" alt="Vape Shop Mumbai Logo" className="footer-logo-bottom" />
            </div>
          </div>
        </footer>

        <a href="https://wa.me/919394309383" className="whatsapp-float" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
          </svg>
        </a>
      </body>
    </html>
  );
}

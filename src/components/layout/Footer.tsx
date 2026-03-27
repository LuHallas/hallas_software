import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div>
          <Link href="/" className={styles.logo}>
            <svg width="22" height="22" viewBox="0 0 26 26" fill="none">
              <rect x="1" y="1" width="10" height="10" stroke="#1E6FD9" strokeWidth="1.5" />
              <rect x="15" y="1" width="10" height="10" stroke="#22D3EE" strokeWidth="1.5" fill="rgba(34,211,238,0.08)" />
              <rect x="1" y="15" width="10" height="10" stroke="#1E6FD9" strokeWidth="1.5" fill="rgba(30,111,217,0.08)" />
              <rect x="15" y="15" width="10" height="10" stroke="#4A97FF" strokeWidth="0.5" />
            </svg>
            <span className={styles.wordmark}>
              HALLAS<em>.SOFTWARE</em>
            </span>
          </Link>
          <p className={styles.tagline}>
            Parceiro técnico para agências de marketing e empresas que precisam de tecnologia real.
          </p>
        </div>

        <div>
          <div className={styles.colTitle}>Serviços</div>
          <div className={styles.links}>
            <Link href="/empresas#servicos" className={styles.link}>Desenvolvimento web</Link>
            <Link href="/empresas#servicos" className={styles.link}>E-commerce</Link>
            <Link href="/tecnologia#enterprise" className={styles.link}>SAP / ERP</Link>
            <Link href="/tecnologia#enterprise" className={styles.link}>Salesforce</Link>
            <Link href="/empresas#servicos" className={styles.link}>Manutenção</Link>
          </div>
        </div>

        <div>
          <div className={styles.colTitle}>Para quem</div>
          <div className={styles.links}>
            <Link href="/agencias" className={styles.link}>Agências de marketing</Link>
            <Link href="/empresas#perfis" className={styles.link}>Empresas em crescimento</Link>
            <Link href="/empresas#perfis" className={styles.link}>Empresas com SAP/ERP</Link>
            <a href="https://wa.me/5515997509313" target="_blank" rel="noopener noreferrer" className={styles.link}>Parcerias</a>
          </div>
        </div>

        <div>
          <div className={styles.colTitle}>Contato</div>
          <div className={styles.links}>
            <a href="https://wa.me/5515997509313" target="_blank" rel="noopener noreferrer" className={styles.link}>Falar com a gente</a>
            <a href="https://wa.me/5515997509313" target="_blank" rel="noopener noreferrer" className={styles.link}>Ser parceiro</a>
            <a href="https://wa.me/5515997509313" target="_blank" rel="noopener noreferrer" className={styles.link}>Briefing de projeto</a>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <span className={styles.copy}>
            © 2025 HALLAS.SOFTWARE · Todos os direitos reservados
          </span>
          <div className={styles.contacts}>
            <a href="mailto:contato@hallassoftware.com.br" className={styles.email}>
              contato@hallassoftware.com.br
            </a>
            <a href="https://wa.me/5515997509313" target="_blank" rel="noopener noreferrer" className={styles.whatsapp}>
              <span>●</span> WhatsApp (15) 9 9750-9313
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
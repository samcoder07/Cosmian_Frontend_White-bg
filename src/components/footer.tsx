import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { brand, footer } from "@/data/site";
import legalPages from "@/data/legal.json";
import styles from "@/styles/footer.module.css";

export function Footer() {
  const [name, ...descriptor] = brand.name.split(" ");

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.main}>
          <div className={styles.identity}>
            <Link href="/" className="brand brand-light" aria-label={`${brand.name} ${footer.home}`}>
              <span className="brand-mark" aria-hidden="true">{name[0]}</span>
              <span className="brand-type">
                <strong>{name}</strong>
                <small>{descriptor.join(" ")}</small>
              </span>
            </Link>
            <p>{brand.statement}</p>
            <Link className={styles.contact} href={footer.contact.href}>
              {footer.contact.label}<ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <nav className={styles.nav} aria-label={footer.navigation}>
            {footer.groups.map(group => (
              <div key={group.title}>
                <h2>{group.title}</h2>
                <ul>
                  {group.links.map(({ label, href }) => (
                    <li key={label}><Link href={href}>{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.art} aria-hidden="true">
          <svg viewBox="0 0 1200 200" fill="none" focusable="false">
            <defs>
              <linearGradient id="footer-ink" x2="1" y2=".3">
                <stop stopColor="#41e6c3" />
                <stop offset=".5" stopColor="#3bbfe8" />
                <stop offset="1" stopColor="#709aff" />
              </linearGradient>
              <linearGradient id="footer-wave">
                <stop stopColor="#50ebe1" stopOpacity="0" />
                <stop offset=".4" stopColor="#50ebe1" />
                <stop offset="1" stopColor="#6bcaff" />
              </linearGradient>
            </defs>
            <text x="600" y="178" textAnchor="middle" textLength="1190" lengthAdjust="spacingAndGlyphs"
              fill="url(#footer-ink)" stroke="url(#footer-ink)" fillOpacity=".09" strokeOpacity=".45">
              {name}
            </text>
            <g stroke="url(#footer-wave)" strokeWidth=".75" opacity=".38">
              {Array.from({ length: 22 }, (_, i) => (
                <path key={i} d={`M-180 ${110 + i * 4} C225 ${-90 + i * 11} 720 ${345 - i * 9} 1400 ${10 + i * 6}`} />
              ))}
            </g>
          </svg>
        </div>

        <div className={styles.bottom}>
          <small>© {new Date().getFullYear()} {brand.name}. {footer.rights}</small>
          <nav aria-label={footer.legalLabel}>
            {Object.entries(legalPages).map(([slug, label]) => (
              <Link key={slug} href={`/legal/${slug}`}>{label}</Link>
            ))}
          </nav>
          <a href="#page-top" className={styles.top}>
            {footer.backToTop}<ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

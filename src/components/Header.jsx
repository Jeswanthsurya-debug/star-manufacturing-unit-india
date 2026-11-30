import { useEffect, useRef, useState } from 'react';
import styles from './Header.module.css';

export default function Header({ site, nav }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  // Close on Escape (return focus to the toggle) and when the viewport grows to desktop.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e) => { if (e.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onChange);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <a className={styles.brand} href="#home" onClick={close}>
          <img src="/assets/logo.svg" alt={site.name} width="190" height="40" />
        </a>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.srOnly}>{open ? 'Close menu' : 'Open menu'}</span>
          <span className={styles.burger} aria-hidden="true" />
        </button>

        <nav id="primary-nav" aria-label="Primary" className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
          <ul className={styles.list}>
            {nav.map((l) => (
              <li key={l.href}><a href={l.href} onClick={close}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

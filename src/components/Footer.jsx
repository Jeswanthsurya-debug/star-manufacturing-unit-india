import styles from './Footer.module.css';

export default function Footer({ site }) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.brand}>{site.fullName}</p>
        <p className={styles.tag}>{site.tagline}</p>
      </div>
    </footer>
  );
}

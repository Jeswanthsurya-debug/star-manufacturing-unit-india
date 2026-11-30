import styles from './Hero.module.css';

export default function Hero({ data }) {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{data.eyebrow}</p>
          <h1 id="hero-title" className={styles.title}>{data.title}</h1>
          <p className={styles.text}>{data.text}</p>
          <div className={styles.actions}>
            <a className="btn btn--primary" href={data.primaryCta.href}>{data.primaryCta.label}</a>
            <a className="btn btn--ghost" href={data.secondaryCta.href}>{data.secondaryCta.label}</a>
          </div>
        </div>
        <img className={styles.art} src="/assets/facility.svg" alt="Stylized industrial manufacturing facility" width="560" height="380" />
      </div>
    </section>
  );
}

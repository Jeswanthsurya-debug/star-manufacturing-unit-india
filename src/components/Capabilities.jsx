import styles from './Capabilities.module.css';

export default function Capabilities({ data }) {
  return (
    <section id="capabilities" className={styles.section} aria-labelledby="cap-title">
      <div className="container">
        <h2 id="cap-title" className={styles.title}>{data.title}</h2>
        <ul className={styles.grid}>
          {data.items.map((c) => (
            <li key={c.number}>
              <article className={styles.card}>
                <span className={styles.number}>{c.number}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

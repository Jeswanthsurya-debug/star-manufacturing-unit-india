import { useId, useState } from 'react';
import styles from './Contact.module.css';

export default function Contact({ data }) {
  const base = useId();
  const [checked, setChecked] = useState({});
  const toggle = (item) => setChecked((c) => ({ ...c, [item]: !c[item] }));
  const done = data.checklist.filter((i) => checked[i]).length;

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className={`container ${styles.wrap}`}>
        <div>
          <h2 id="contact-title" className={styles.title}>{data.title}</h2>
          <p className={styles.text}>{data.text}</p>
          <a className={`btn btn--primary ${styles.link}`} href="#enquiry">{data.linkLabel}</a>
        </div>

        <fieldset id="enquiry" className={styles.checklist}>
          <legend>{data.checklistTitle}</legend>
          <ul>
            {data.checklist.map((item) => {
              const id = `${base}-${item.replace(/\s+/g, '-')}`;
              return (
                <li key={item}>
                  <input id={id} type="checkbox" checked={Boolean(checked[item])} onChange={() => toggle(item)} />
                  <label htmlFor={id}>{item}</label>
                </li>
              );
            })}
          </ul>
          <p className={styles.progress} role="status">{done} of {data.checklist.length} ready</p>
        </fieldset>
      </div>
    </section>
  );
}

import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Capabilities from './components/Capabilities.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import content from './content.json';
import styles from './App.module.css';

/** Page shell: skip link + semantic landmarks (header, main, footer). */
export default function App() {
  return (
    <div className={styles.app}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header site={content.site} nav={content.nav} />
      <main id="main" className={styles.main}>
        <Hero data={content.hero} />
        <Capabilities data={content.capabilities} />
        <Contact data={content.contact} />
      </main>
      <Footer site={content.site} />
    </div>
  );
}

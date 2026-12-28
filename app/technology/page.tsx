import type { Metadata } from 'next';
import SiteNav from '../SiteNav';
import SocialLinks from '../SocialLinks';
import AppSection from './AppSection';
import { apps } from './apps';
import styles from './page.module.css';

const url = 'https://www.workathomecc.com/technology';
const title = 'The Software Behind Our Teams | Work@Home';
const description = 'See the software our call center teams work with every day: the Focus Portal for running the day and VibeCheck QA for call quality and coaching. Watch the videos and try a demo.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', images: ['/og.jpg'] },
  twitter: { title, description, card: 'summary_large_image', images: ['/og.jpg'] },
};

export default function TechnologyPage() {
  return (
    <div className={`site ${styles.page}`}>
      <SiteNav current="/technology" />

      <main>
        <header className={styles.hero}>
          <div className="wrap">
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Technology</span>
            </nav>
            <p className="eyebrow">Our software suite</p>
            <h1>The software <span>behind our teams.</span></h1>
            <p className={styles.lead}>Tailor-made for our teams. And it keeps getting better.</p>

            <ul className={styles.cards}>
              {apps.map((app) => (
                <li key={app.id}>
                  <a className={styles.card} href={`#${app.id}`}>
                    <img src={app.cardPicture} width="1280" height="720" alt="" />
                    <span className={styles.cardText}>
                      <strong>{app.name}</strong>
                      <span>{app.cardLine}</span>
                      <b>{app.demo ? 'Watch and try' : 'Watch'} <i aria-hidden="true">↓</i></b>
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <div className={`${styles.card} ${styles.more}`}>
                  <span className={styles.cardText}>
                    <strong>More on the way</strong>
                    <span>New tools join this page as they are ready.</span>
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </header>

        {apps.map((app, index) => (
          <AppSection key={app.id} app={app} light={index % 2 === 0} flip={index % 2 === 1} />
        ))}

        <section className={styles.end} aria-labelledby="show-around-heading">
          <div className="wrap">
            <h2 id="show-around-heading">Want us to show you around?</h2>
            <a className="btn btn-signal" href="/#contact">Start the conversation</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="foot-grid">
            <a className="foot-logo" href="/" aria-label="Work at Home Call Center — home"><img src="/logo-mist.png" width="90" height="38" alt="Work@Home Call Center" /></a>
            <address className="foot-col foot-address">Ave Manuel M de Leon 1301 1 1001<br />Rio Tijuana Zona Oriente<br />Tijuana, Baja California, Mexico 22010</address>
            <address className="foot-col foot-address">175 SW 7th Street, Suite 1517-336<br />Miami, FL 33130, United States</address>
            <div className="foot-links foot-col"><a href="/#services">Services</a><a href="/opportunities">Careers</a><a href="/privacy">Privacy notice</a></div>
            <SocialLinks />
          </div>
          <div className="foot-base"><span>© 2026 WORK AT HOME CALL CENTER</span><span>OPERATIONAL EXCELLENCE, DELIVERED REMOTELY</span></div>
        </div>
      </footer>
    </div>
  );
}

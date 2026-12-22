import styles from './Career.module.css';

export default function Career() {
  return (
    <section className={styles.content}>
      <p className={styles.eyebrow}>Career</p>
      <h1>Where I'm headed</h1>
      <p className={styles.lede}>
        I'm excited to keep building useful software and growing as a computer
        scientist.
      </p>

      <div className={styles.timeline}>
        <div className={styles.entry}>
          <h3>Recently graduated</h3>
          <p className={styles.meta}>University of North Florida · December 2026</p>
          <p>
            I graduated cum laude with a B.S. in Computer Science. Through
            undergraduate research and team projects, I built experience in
            computer vision, full-stack development, and Android apps.
          </p>
        </div>
      </div>
    </section>
  );
}

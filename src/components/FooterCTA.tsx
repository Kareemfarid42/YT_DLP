import styles from './FooterCTA.module.css';
import rocketIcon from '../assets/rocket_icon.png';
import targetIcon from '../assets/target_icon.png';

const FooterCTA = () => {
  return (
    <section className={styles.ctaSection}>
      <div className={`container ${styles.container}`}>
        
        <img src={rocketIcon} alt="Rocket" className={`${styles.decoIcon} ${styles.rocket}`} />
        
        <div className={styles.content}>
          <h2 className={styles.headline}>
            Your <span className="text-red">YouTube Journey</span> Can Change Your Life
          </h2>
          <p className={styles.subheadline}>
            Take the first step today. I'll be your partner in growing your channel and your income.
          </p>
          <button className={`btn btn-primary ${styles.btn}`}>
            Let's Grow Your Channel Together
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </button>
        </div>
        
        <img src={targetIcon} alt="Target" className={`${styles.decoIcon} ${styles.target}`} />
        
      </div>
    </section>
  );
};

export default FooterCTA;

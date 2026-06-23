import styles from './HeroSection.module.css';
import heroGuy from '../assets/hero_guy.png';
import silverPlayButton from '../assets/silver_play_button.png';
import youtube3d from '../assets/3d_youtube_icon.png';
import music3d from '../assets/3d_music_icon.png';

const HeroSection = () => {
  return (
    <section id="home" className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        
        {/* Left Content */}
        <div className={styles.heroContent}>
          <h1 className={styles.headline}>
            Let's Turn Your <br />
            <span className="text-red">YouTube</span> Channel <br />
            Into Your <span className="text-red">Income</span>
          </h1>
          
          <h2 className={styles.subheadline}>
            I'll Help You Grow, Get Monetized & Earn
          </h2>
          
          <p className={styles.description}>
            No fake views. No bots. Only real strategies, organic growth and proven methods that help you build a channel that YouTube loves and pays for.
          </p>
          
          <div className={styles.buttonGroup}>
            <button className="btn btn-primary">
              Start My YouTube Journey
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 16 16 12 12 8"></polyline>
                <line x1="8" y1="12" x2="16" y2="12"></line>
              </svg>
            </button>
            <button className="btn btn-outline">
              Download Roadmap PDF
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </button>
          </div>
          
          <div className={styles.trustIndicators}>
            <div className={styles.trustItem}>
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              <span>100% Organic Methods</span>
            </div>
            <div className={styles.trustItem}>
               <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
              <span>Real Growth</span>
            </div>
            <div className={styles.trustItem}>
               <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              <span>Personal Guidance</span>
            </div>
          </div>
        </div>

        {/* Right Visuals */}
        <div className={styles.heroVisuals}>
          <img src={heroGuy} alt="YouTube Growth Partner" className={styles.mainImage} />
          
          {/* Floating elements */}
          <div className={`${styles.floatingCard} ${styles.growthCard}`}>
            <span className={styles.cardTitle}>Channel Growth</span>
            <strong className={styles.cardValue}>+250K</strong>
            <span className={styles.cardSub}>Subscribers</span>
            <svg className={styles.chartLine} viewBox="0 0 100 30" preserveAspectRatio="none">
              <path d="M0,25 L10,20 L20,22 L30,15 L40,18 L50,10 L60,12 L70,5 L80,8 L90,2 L100,5" fill="none" stroke="var(--primary-color)" strokeWidth="2"/>
            </svg>
          </div>
          
          <div className={`${styles.floatingCard} ${styles.plaqueCard}`}>
            <img src={silverPlayButton} alt="Silver Play Button" className={styles.plaqueImg} />
            <div className={styles.plaqueText}>
              <small>Presented to</small>
              <strong>Growing Together</strong>
              <small>For passing 100,000 Subscribers</small>
            </div>
            <div className={styles.ytLogo}>
               <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
               <span>YouTube</span>
            </div>
          </div>
          
          <div className={`${styles.floatingCard} ${styles.viewsCard}`}>
            <div className={styles.viewsContent}>
              <span className={styles.cardTitle}>Total Views</span>
              <strong className={styles.cardValue}>12.5M</strong>
            </div>
            <div className={styles.bars}>
              <div className={styles.bar} style={{height: '30%'}}></div>
              <div className={styles.bar} style={{height: '50%'}}></div>
              <div className={styles.bar} style={{height: '80%'}}></div>
              <div className={styles.bar} style={{height: '100%', backgroundColor: 'var(--primary-color)'}}></div>
            </div>
          </div>

          <img src={youtube3d} alt="3D YouTube" className={`${styles.icon3d} ${styles.iconYt}`} />
          <img src={music3d} alt="3D Music" className={`${styles.icon3d} ${styles.iconMusic}`} />
          
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

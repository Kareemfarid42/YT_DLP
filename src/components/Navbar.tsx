import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.navbar}`}>
        <div className={styles.logo}>
          <div className={styles.playIcon}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <div className={styles.logoText}>
            <strong>Your YouTube</strong>
            <span>Growth Partner</span>
          </div>
        </div>

        <nav className={styles.navLinks}>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#pricing">Pricing</a>
          <a href="#roadmap">Roadmap</a>
        </nav>

        <button className={`btn btn-primary ${styles.ctaBtn}`}>
          Let's Work Together
        </button>
      </div>
    </header>
  );
};

export default Navbar;

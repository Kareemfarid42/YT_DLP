import styles from './GrowthShowcase.module.css';

const GrowthShowcase = () => {
  return (
    <section className={styles.showcaseSection}>
      <div className={`container ${styles.container}`}>
        
        {/* Left Side: Content */}
        <div className={styles.content}>
          <h2 className={styles.headline}>
            See The <span className="text-red">Growth</span><br />
            For Yourself
          </h2>
          <p className={styles.description}>
            Here's one of my channels where I've used the same strategies I'll use for you.
          </p>
          
          <ul className={styles.checkList}>
            <li>
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              Real Views
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              Real Engagement
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              Real Growth
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              Real Results
            </li>
          </ul>
          
          <button className={`btn btn-primary ${styles.btn}`}>
            Check Channel Growth
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </button>
        </div>

        {/* Right Side: Dashboard */}
        <div className={styles.dashboard}>
          <div className={styles.dashHeader}>
            <div className={styles.channelInfo}>
              <div className={styles.channelIcon}>
                <svg viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
              </div>
              <span className={styles.channelName}>Growing Together</span>
            </div>
            <div className={styles.dashStats}>
              <div className={styles.dashStat}>
                <small>Subscribers</small>
                <strong>256K</strong>
              </div>
              <div className={styles.dashStat}>
                <small>Total Views</small>
                <strong>12.5M</strong>
              </div>
              <div className={styles.dashStat}>
                <small>Total Videos</small>
                <strong>235</strong>
              </div>
            </div>
          </div>
          
          <div className={styles.dashBody}>
            <div className={styles.chartArea}>
              <span className={styles.chartTitle}>Views (Last 365 Days)</span>
              
              <div className={styles.chartWrapper}>
                <div className={styles.yAxis}>
                  <span>400K</span>
                  <span>300K</span>
                  <span>200K</span>
                  <span>100K</span>
                  <span>0</span>
                </div>
                <div className={styles.chartContent}>
                  {/* Mock SVG Line Chart */}
                  <svg viewBox="0 0 500 200" className={styles.lineChart} preserveAspectRatio="none">
                    <path d="M0,180 L40,170 L80,175 L120,130 L160,140 L200,135 L240,110 L280,120 L320,80 L360,90 L400,100 L440,60 L480,80 L500,40" fill="none" stroke="var(--primary-color)" strokeWidth="3" />
                    {/* Add gradient fill below line */}
                    <path d="M0,180 L40,170 L80,175 L120,130 L160,140 L200,135 L240,110 L280,120 L320,80 L360,90 L400,100 L440,60 L480,80 L500,40 L500,200 L0,200 Z" fill="url(#chartGrad)" opacity="0.2" />
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--primary-color)" />
                        <stop offset="100%" stopColor="transparent" />
                      </linearGradient>
                    </defs>
                  </svg>
                  
                  <div className={styles.xAxis}>
                    <span>May</span>
                    <span>Jul</span>
                    <span>Sep</span>
                    <span>Nov</span>
                    <span>Jan</span>
                    <span>Mar</span>
                    <span>May</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className={styles.sideStats}>
              <div className={styles.sideStat}>
                <div className={styles.iconBg}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
                <div>
                  <small>Watch Time (Hours)</small>
                  <strong>1.2M+</strong>
                </div>
              </div>
              <div className={styles.sideStat}>
                <div className={styles.iconBg}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg></div>
                <div>
                  <small>Likes</small>
                  <strong>320K+</strong>
                </div>
              </div>
              <div className={styles.sideStat}>
                <div className={styles.iconBg}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
                <div>
                  <small>Comments</small>
                  <strong>28K+</strong>
                </div>
              </div>
              <div className={styles.sideStat}>
                <div className={styles.iconBg}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></div>
                <div>
                  <small>Shares</small>
                  <strong>45K+</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default GrowthShowcase;

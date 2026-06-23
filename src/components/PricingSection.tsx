import styles from './PricingSection.module.css';

const PricingSection = () => {
  return (
    <section id="pricing" className={styles.pricingSection}>
      <div className={`container`}>
        <h2 className={styles.headline}>
          Simple Packages, <span className="text-red">Real Results</span>
        </h2>
        
        <div className={styles.pricingLayout}>
          
          {/* Pricing Cards */}
          <div className={styles.pricingCards}>
            
            {/* Starter Package */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Starter Growth</h3>
              <p className={styles.cardDesc}>Perfect for beginners who need guidance and direction.</p>
              <div className={styles.price}>
                <strong>$49</strong><span>/month</span>
              </div>
              <ul className={styles.featureList}>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Channel Review</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> SEO & Optimization</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Growth Suggestions</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Monetization Roadmap</li>
              </ul>
              <button className="btn btn-outline" style={{width: '100%'}}>Get Started</button>
            </div>
            
            {/* Pro Package */}
            <div className={`${styles.card} ${styles.popularCard}`}>
              <div className={styles.popularTag}>Most Popular</div>
              <h3 className={styles.cardTitle}>Growth + Content</h3>
              <p className={styles.cardDesc}>For creators who want help with content too.</p>
              <div className={styles.price}>
                <strong>$99</strong><span>/month</span>
              </div>
              <ul className={styles.featureList}>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Everything in Starter</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Video Editing</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Thumbnail Design</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Content Planning</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Upload Optimization</li>
              </ul>
              <button className="btn btn-primary" style={{width: '100%'}}>Get Started</button>
            </div>
            
            {/* Premium Package */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Full YouTube Partner</h3>
              <p className={styles.cardDesc}>Complete support to grow, scale and monetize your channel.</p>
              <div className={styles.price}>
                <strong>$149</strong><span>/month</span>
              </div>
              <ul className={styles.featureList}>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Everything in Growth + Content</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Full Growth Strategy</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Analytics & Reporting</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Personal Guidance</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Long Term Scaling</li>
              </ul>
              <button className="btn btn-outline" style={{width: '100%'}}>Get Started</button>
            </div>
            
          </div>
          
          {/* Right Side Panels */}
          <div className={styles.sidePanels}>
            
            <div className={styles.whyWorkCard}>
              <h3 className={styles.sideTitle}>
                <svg viewBox="0 0 24 24" fill="var(--primary-color)"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                Why Work With Me?
              </h3>
              <ul className={styles.sideList}>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> 100% Real & Organic Methods</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> No Fake Views or Bots</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Proven Strategies</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Personal Attention</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Long Term Results</li>
              </ul>
            </div>
            
            <div className={styles.notReadyCard}>
              <div className={styles.notReadyContent}>
                <div className={styles.docIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                </div>
                <div>
                  <h4 className={styles.notReadyTitle}>Not Ready for Services?</h4>
                  <p className={styles.notReadyDesc}>No problem! Start with my YouTube Monetization Roadmap PDF.</p>
                </div>
              </div>
              <button className="btn btn-primary" style={{width: '100%', marginTop: '1rem'}}>
                Download PDF - $9.99
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              </button>
            </div>
            
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

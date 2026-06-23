import styles from './ProcessSection.module.css';

const steps = [
  {
    number: '1',
    title: 'Month 1 - Build Foundation',
    items: [
      'Channel Setup & Optimization',
      'Content Direction',
      'Thumbnail & Branding',
      'Upload Strategy'
    ]
  },
  {
    number: '2',
    title: 'Month 2 - Improve Performance',
    items: [
      'Better CTR',
      'Better Retention',
      'Audience Understanding',
      'Content Improvements'
    ]
  },
  {
    number: '3',
    title: 'Month 3 - Scale & Monetize',
    items: [
      'Consistent Growth',
      'More Views & Subscribers',
      'Monetization Preparation',
      'Strong Income Potential'
    ]
  }
];

const ProcessSection = () => {
  return (
    <section id="process" className={styles.processSection}>
      <div className={`container`}>
        <h2 className={styles.headline}>
          The 3 Month <span className="text-red">Growth Journey</span>
        </h2>
        
        <div className={styles.timeline}>
          <div className={styles.dashedLine}></div>
          
          <div className={styles.steps}>
            {steps.map((step, index) => (
              <div key={index} className={styles.step}>
                <div className={styles.stepNumber}>{step.number}</div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <ul className={styles.stepList}>
                  {step.items.map((item, idx) => (
                    <li key={idx}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;

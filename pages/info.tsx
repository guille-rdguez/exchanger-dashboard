import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import Metadata from "@/components/metadata/Metadata"; 
import styles from "@/styles/Info.module.scss";

export default function Info() {
  return (
    <>
      {/* Usamos el componente Metadata aquí */}
      <Metadata 
        title="Info - Exchanger" 
        description="Learn more about Exchanger, our mission, and global infrastructure." 
      />

      <Header />

      <main className={styles.mainWrapper}>
        <section className={styles.introSection}>
          <h1 className={styles.mainTitle}>About Exchanger</h1>
          <p className={styles.subtitle}>
            Redefining how the world accesses financial data. Fast, secure, and reliable.
          </p>
        </section>

        <div className={styles.responsiveGrid}>
          <div className={styles.contentColumn}>
            <h2 className={`${styles.sectionTitle} ${styles.firstTitle}`}>
              🎯 Our Mission
            </h2>
            <p className={styles.textBlock}>
              We believe that access to accurate financial data shouldn't be complicated. 
              Whether you are a traveler checking rates for your next trip or a business 
              managing international transactions, speed and precision are non-negotiable.
              We strip away the noise to give you exactly what you need.
            </p>

            <h2 className={styles.sectionTitle}>🌍 Global Infrastructure</h2>
            <p className={styles.textBlock}>
              Exchanger is built on top of a robust global network. By connecting directly to the 
              <strong> Fixer.io API</strong>, we bypass traditional banking delays to deliver rates 
              that are updated hourly. Our servers are optimized for ultra-low latency, ensuring that 
              when the market moves, you see it instantly.
            </p>

            <h2 className={styles.sectionTitle}>🔒 Security & Privacy</h2>
            <p className={styles.textBlock}>
              Data integrity is at the core of our philosophy. We do not store your search history, 
              and all connections are encrypted with banking-grade security protocols. 
              Your financial curiosity remains private, safe, and secure from third-party trackers.
            </p>

            <h2 className={styles.sectionTitle}>🤝 Open Transparency</h2>
            <p className={styles.textBlock}>
              We believe in open-source principles and clear data sourcing. Unlike other dashboards 
              that hide fees or skew numbers, Exchanger shows you the raw mid-market rate 
              directly from the source. What you see is exactly what the market says.
            </p>

            <div className={styles.statsBox}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>170+</span>
                <span className={styles.statLabel}>Currencies</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>0.1s</span>
                <span className={styles.statLabel}>Latency</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>99.9%</span>
                <span className={styles.statLabel}>Accuracy</span>
              </div>
            </div>
          </div>

          <div className={styles.imageColumn}>
            <img 
              src="https://placebear.com/g/600/900" 
              alt="Secure Banking Bear" 
            />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
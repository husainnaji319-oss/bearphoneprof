import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <>
      <Head>
        <title>BEAR PHONE - دب فون | Saudi's #1 Phone Marketplace</title>
        <meta name="description" content="Buy and sell phones in Saudi Arabia. Premium iPhones and Android devices with instant WhatsApp support." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        {/* Hero Section */}
        <div className={styles.hero}>
          <div className={styles.logo}>
            <span className={styles.bear}>🐻</span>
            <h1 className={styles.title}>
              BEAR PHONE
              <span className={styles.titleArabic}>دب فون</span>
            </h1>
          </div>
          
          <p className={styles.tagline}>
            <span className={styles.english}>Power • Protection • Performance</span>
            <span className={styles.arabic}>قوة • حماية • أداء</span>
          </p>
        </div>

        {/* Download Section */}
        <div className={styles.downloadSection}>
          <h2 className={styles.downloadTitle}>
            <span className={styles.arabic}>حمّل التطبيق الآن</span>
            <span className={styles.english}>Download the App</span>
          </h2>

          <div className={styles.downloadButtons}>
            <a 
              href="https://apps.apple.com/app/bear-phone/idXXXXXXXXX" 
              className={styles.downloadBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className={styles.btnContent}>
                <span className={styles.btnIcon}>🍎</span>
                <div className={styles.btnText}>
                  <span className={styles.btnSmall}>Download on the</span>
                  <span className={styles.btnLarge}>App Store</span>
                </div>
              </div>
            </a>

            <a 
              href="https://play.google.com/store/apps/details?id=com.bearphone.emporium" 
              className={styles.downloadBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className={styles.btnContent}>
                <span className={styles.btnIcon}>▶️</span>
                <div className={styles.btnText}>
                  <span className={styles.btnSmall}>GET IT ON</span>
                  <span className={styles.btnLarge}>Google Play</span>
                </div>
              </div>
            </a>
          </div>

          {/* QR Code Section */}
          <div className={styles.qrSection}>
            <div className={styles.qrCode}>
              <div className={styles.qrPlaceholder}>
                <p>QR CODE</p>
                <p className={styles.qrInstructions}>Scan to download</p>
              </div>
            </div>
            <p className={styles.qrText}>
              <span className={styles.arabic}>امسح الرمز للتحميل</span>
              <span className={styles.english}>Scan QR to download instantly</span>
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className={styles.features}>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>💬</span>
            <h3>
              <span className={styles.arabic}>دعم واتساب فوري</span>
              <span className={styles.english}>Instant WhatsApp Support</span>
            </h3>
            <p className={styles.featureDesc}>
              Connect directly with our team for quick responses
            </p>
          </div>

          <div className={styles.feature}>
            <span className={styles.featureIcon}>📱</span>
            <h3>
              <span className={styles.arabic}>بيع وشراء الأجهزة</span>
              <span className={styles.english}>Buy & Sell Devices</span>
            </h3>
            <p className={styles.featureDesc}>
              Premium iPhones and Android phones at best prices
            </p>
          </div>

          <div className={styles.feature}>
            <span className={styles.featureIcon}>🎯</span>
            <h3>
              <span className={styles.arabic}>برنامج VIP الحصري</span>
              <span className={styles.english}>Exclusive VIP Program</span>
            </h3>
            <p className={styles.featureDesc}>
              Join Bear Hunt for special deals and rewards
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <div className={styles.contact}>
          <h2 className={styles.contactTitle}>
            <span className={styles.arabic}>تواصل معنا</span>
            <span className={styles.english}>Get in Touch</span>
          </h2>
          
          <div className={styles.contactButtons}>
            <a 
              href="https://wa.me/966548230051?text=مرحباً، أود الاستفسار عن" 
              className={styles.whatsappBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.whatsappIcon}>💬</span>
              <span>WhatsApp: +966 54 823 0051</span>
            </a>

            <a 
              href="mailto:iphonebear9@gmail.com" 
              className={styles.emailBtn}
            >
              <span className={styles.emailIcon}>📧</span>
              <span>iphonebear9@gmail.com</span>
            </a>
          </div>

          <p className={styles.location}>
            <span className={styles.locationIcon}>📍</span>
            <span className={styles.arabic}>شارع الملك فهد، الخبر الشمالية</span>
            <span className={styles.english}>King Fahd Street, Northern Khobar</span>
          </p>
        </div>

        {/* Footer */}
        <footer className={styles.footer}>
          <div className={styles.footerLinks}>
            <a href="/privacy">Privacy Policy</a>
            <span>•</span>
            <a href="/terms">Terms & Conditions</a>
          </div>
          <p className={styles.copyright}>
            © 2026 BEAR PHONE. All rights reserved.
          </p>
        </footer>
      </main>
    </>
  );
}

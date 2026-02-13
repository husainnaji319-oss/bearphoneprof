import Head from 'next/head';
import Link from 'next/link';

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy Policy - BEAR PHONE</title>
      </Head>
      
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem', color: '#fff' }}>
        <Link href="/" style={{ color: '#00D4FF', marginBottom: '2rem', display: 'inline-block' }}>
          ← Back to Home
        </Link>
        
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Privacy Policy</h1>
        
        <div style={{ lineHeight: '1.8', opacity: '0.9' }}>
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>1. Information We Collect</h2>
          <p>We collect information you provide directly to us, including name, phone number, and location data when you use our app.</p>
          
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>2. How We Use Your Information</h2>
          <p>We use the information we collect to provide, maintain, and improve our services, including processing orders and connecting you with our sales team via WhatsApp.</p>
          
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>3. WhatsApp Integration</h2>
          <p>Our app integrates with WhatsApp to facilitate communication. When you click "Contact via WhatsApp," you'll be directed to WhatsApp with a pre-filled message.</p>
          
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>4. Data Storage</h2>
          <p>We store your preferences and cart items locally on your device. This data is not transmitted to our servers unless you explicitly contact us.</p>
          
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>5. Third-Party Services</h2>
          <p>We do not share your personal information with third parties except as necessary to provide our services (e.g., WhatsApp for messaging).</p>
          
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>6. Contact Us</h2>
          <p>If you have questions about this Privacy Policy, please contact us at iphonebear9@gmail.com</p>
          
          <p style={{ marginTop: '3rem', opacity: '0.6', fontSize: '0.9rem' }}>Last updated: February 2026</p>
        </div>
      </div>
    </>
  );
}

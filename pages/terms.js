import Head from 'next/head';
import Link from 'next/link';

export default function Terms() {
  return (
    <>
      <Head>
        <title>Terms & Conditions - BEAR PHONE</title>
      </Head>
      
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem', color: '#fff' }}>
        <Link href="/" style={{ color: '#00D4FF', marginBottom: '2rem', display: 'inline-block' }}>
          ← Back to Home
        </Link>
        
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Terms & Conditions</h1>
        
        <div style={{ lineHeight: '1.8', opacity: '0.9' }}>
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>1. Acceptance of Terms</h2>
          <p>By accessing and using the BEAR PHONE app, you accept and agree to be bound by these Terms and Conditions.</p>
          
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>2. Service Description</h2>
          <p>BEAR PHONE is a mobile marketplace connecting buyers and sellers of mobile phones in Saudi Arabia. We facilitate communication between parties but do not directly sell devices.</p>
          
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>3. User Responsibilities</h2>
          <p>Users are responsible for providing accurate information and ensuring all communications are conducted professionally and honestly.</p>
          
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>4. Device Warranties</h2>
          <p>All devices are sold "as-is" unless otherwise specified. Users should inspect devices and verify conditions before purchase.</p>
          
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>5. Prohibited Activities</h2>
          <p>Users may not use the app for fraudulent activities, spam, or any illegal purposes.</p>
          
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>6. Limitation of Liability</h2>
          <p>BEAR PHONE is not responsible for disputes between buyers and sellers, device defects, or transaction outcomes.</p>
          
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>7. Modifications</h2>
          <p>We reserve the right to modify these terms at any time. Continued use of the app constitutes acceptance of modified terms.</p>
          
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>8. Governing Law</h2>
          <p>These terms are governed by the laws of the Kingdom of Saudi Arabia.</p>
          
          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem' }}>9. Contact</h2>
          <p>For questions about these Terms, contact us at iphonebear9@gmail.com</p>
          
          <p style={{ marginTop: '3rem', opacity: '0.6', fontSize: '0.9rem' }}>Last updated: February 2026</p>
        </div>
      </div>
    </>
  );
}

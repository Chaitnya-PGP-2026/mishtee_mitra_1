"use client";

import React, { useState, useEffect } from 'react';

/**
 * mishTee Delivery Mitra - Mobile Dashboard
 * Engineered with a mobile-first approach and strict inline styling.
 */
export default function DeliveryDashboard() {
  const [pulse, setPulse] = useState(1);

  // Animation effect for the "Agent Online" indicator
  useEffect(() => {
    const interval = setInterval(() => {
      setPulse((prev) => (prev === 1 ? 0.4 : 1));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  // --- Style Objects ---
  const styles = {
    wrapper: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      minHeight: '100vh',
      backgroundColor: '#F2F4F7',
      margin: 0,
      padding: 0,
    } as React.CSSProperties,
    
    mobileContainer: {
      width: '100%',
      maxWidth: '500px',
      minHeight: '100vh',
      backgroundColor: '#FFFFFF',
      display: 'flex',
      flexDirection: 'column' as const,
      padding: '24px',
      boxSizing: 'border-box' as const,
      position: 'relative' as const,
    } as React.CSSProperties,

    header: {
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      marginTop: '20px',
      marginBottom: '40px',
    } as React.CSSProperties,

    logo: {
      width: '80px',
      height: 'auto',
      marginBottom: '12px',
    } as React.CSSProperties,

    title: {
      color: '#FF6B00',
      fontSize: '22px',
      fontWeight: '800',
      margin: '0 0 8px 0',
      fontFamily: 'sans-serif',
      textAlign: 'center' as const,
    } as React.CSSProperties,

    statusBadge: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#E8F5E9',
      padding: '6px 12px',
      borderRadius: '20px',
      gap: '8px',
    } as React.CSSProperties,

    statusDot: {
      width: '8px',
      height: '8px',
      backgroundColor: '#2E7D32',
      borderRadius: '50%',
      opacity: pulse,
      transition: 'opacity 0.4s ease-in-out',
      boxShadow: '0 0 4px #2E7D32',
    } as React.CSSProperties,

    statusText: {
      fontSize: '13px',
      fontWeight: '600',
      color: '#2E7D32',
      fontFamily: 'sans-serif',
    } as React.CSSProperties,

    taskCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
      border: '1px solid #F0F0F0',
      marginBottom: '30px',
    } as React.CSSProperties,

    taskLabel: {
      fontSize: '12px',
      color: '#999',
      fontWeight: 'bold',
      textTransform: 'uppercase' as const,
      letterSpacing: '0.5px',
      marginBottom: '8px',
      fontFamily: 'sans-serif',
    } as React.CSSProperties,

    taskMain: {
      fontSize: '20px',
      color: '#333',
      fontWeight: '700',
      fontFamily: 'sans-serif',
    } as React.CSSProperties,

    button: {
      backgroundColor: '#FF6B00',
      color: '#FFFFFF',
      border: 'none',
      borderRadius: '14px',
      padding: '20px',
      fontSize: '18px',
      fontWeight: '700',
      cursor: 'pointer',
      width: '100%',
      marginTop: 'auto',
      boxShadow: '0 8px 20px rgba(255, 107, 0, 0.25)',
      fontFamily: 'sans-serif',
      transition: 'transform 0.1s active',
    } as React.CSSProperties,
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.mobileContainer}>
        {/* Logo & Identity */}
        <header style={styles.header}>
          <img 
            src="https://raw.githubusercontent.com/sudhir-voleti/mishtee-magic/main/mishTee_logo.png" 
            alt="mishTee Logo" 
            style={styles.logo}
          />
          <h1 style={styles.title}>mishTee Delivery Mitra</h1>
          
          <div style={styles.statusBadge}>
            <div style={styles.statusDot}></div>
            <span style={styles.statusText}>Agent Online</span>
          </div>
        </header>

        {/* Primary Delivery Card */}
        <div style={styles.taskCard}>
          <div style={styles.taskLabel}>Active Task</div>
          <div style={styles.taskMain}>Deliver to: Arjun Mehta</div>
          <div style={{ marginTop: '12px', fontSize: '14px', color: '#666', fontFamily: 'sans-serif' }}>
            Sector 5, Hitech City Phase 2
          </div>
        </div>

        {/* Footer Action */}
        <button 
          style={styles.button}
          onClick={() => window.open('https://maps.google.com', '_blank')}
          onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.98)')}
          onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          Start Navigation
        </button>

        <footer style={{ textAlign: 'center', marginTop: '20px', fontSize: '11px', color: '#CCC', fontFamily: 'sans-serif' }}>
          Secure Connection • Terminal ID: MT-442
        </footer>
      </div>
    </div>
  );
}

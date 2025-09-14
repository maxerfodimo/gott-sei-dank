'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import styles from './page.module.css';

interface PrayerRecord {
  id: string;
  date: string;
  time: string;
  timestamp: number;
}

export default function Home() {
  const [prayers, setPrayers] = useState<PrayerRecord[]>([]);

  useEffect(() => {
    // Load prayers from localStorage on component mount
    const savedPrayers = localStorage.getItem('gott-sei-dank-prayers');
    if (savedPrayers) {
      try {
        setPrayers(JSON.parse(savedPrayers));
      } catch (error) {
        console.error('Error loading prayers from localStorage:', error);
      }
    }
  }, []);

  const handlePrayerClick = () => {
    const now = new Date();
    const newPrayer: PrayerRecord = {
      id: Date.now().toString(),
      date: now.toLocaleDateString('de-DE'),
      time: now.toLocaleTimeString('de-DE'),
      timestamp: now.getTime()
    };

    const updatedPrayers = [newPrayer, ...prayers];
    setPrayers(updatedPrayers);
    
    // Save to localStorage
    localStorage.setItem('gott-sei-dank-prayers', JSON.stringify(updatedPrayers));
  };

  return (
    <>
      <Header />
      <div className={styles.container}>
        <h1 className={styles.title}>Gott Sei Dank</h1>
        
        <div className={styles.card}>
        <button 
          className={styles.button}
          onClick={handlePrayerClick}
        >
          Gott Sei Dank
        </button>
        
        <h2 className={styles.subtitle}>Prayer History</h2>
        
        {prayers.length === 0 ? (
          <div className={styles.emptyState}>
            No prayers recorded yet. Click the button above to start!
          </div>
        ) : (
          <ul className={styles.list}>
            {prayers.map((prayer) => (
              <li key={prayer.id} className={styles.listItem}>
                <div>Prayer #{prayers.indexOf(prayer) + 1}</div>
                <div className={styles.dateTime}>
                  {prayer.date} at {prayer.time}
                </div>
              </li>
            ))}
          </ul>
        )}
        </div>
      </div>
    </>
  );
}

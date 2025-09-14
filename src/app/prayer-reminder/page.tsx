'use client';

import Header from '@/components/Header';
import styles from './page.module.css';

export default function PrayerReminder() {
  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.content}>
        <h1 className={styles.title}>Why Prayer Matters</h1>
        
        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>The Importance of Prayer</h2>
          <p className={styles.text}>
            Prayer is one of the most fundamental aspects of a believer&apos;s relationship with God. 
            It&apos;s not just a religious duty, but a vital connection that nourishes our spiritual life.
          </p>
        </div>

        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>Benefits of Regular Prayer</h2>
          <ul className={styles.benefitsList}>
            <li className={styles.benefitItem}>
              <strong>Spiritual Growth:</strong> Prayer deepens your relationship with God and strengthens your faith.
            </li>
            <li className={styles.benefitItem}>
              <strong>Peace and Comfort:</strong> Regular prayer brings inner peace and helps you find comfort in difficult times.
            </li>
            <li className={styles.benefitItem}>
              <strong>Guidance:</strong> Prayer helps you seek God&apos;s wisdom and direction for your life decisions.
            </li>
            <li className={styles.benefitItem}>
              <strong>Gratitude:</strong> Expressing thanks to God helps cultivate a grateful heart and positive outlook.
            </li>
            <li className={styles.benefitItem}>
              <strong>Strength:</strong> Prayer provides spiritual strength to face life&apos;s challenges with courage.
            </li>
          </ul>
        </div>

        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>How to Start</h2>
          <div className={styles.stepsList}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <div className={styles.stepContent}>
                <h3>Set a Time</h3>
                <p>Choose a consistent time each day for prayer - morning, evening, or both.</p>
              </div>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <div className={styles.stepContent}>
                <h3>Find a Quiet Place</h3>
                <p>Create a peaceful environment where you can focus without distractions.</p>
              </div>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <div className={styles.stepContent}>
                <h3>Be Honest</h3>
                <p>Speak from your heart. God knows your thoughts and feelings already.</p>
              </div>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>4</div>
              <div className={styles.stepContent}>
                <h3>Listen</h3>
                <p>Take time to be still and listen for God&apos;s voice in your heart.</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>Remember</h2>
          <p className={styles.reminderText}>
            &quot;Pray without ceasing&quot; - 1 Thessalonians 5:17
          </p>
          <p className={styles.text}>
            Prayer is not about perfect words or lengthy sessions. It&apos;s about maintaining 
            a constant connection with God throughout your day. Every moment of gratitude, 
            every whispered request, every silent meditation is a form of prayer.
          </p>
        </div>
        </div>
      </div>
    </>
  );
}
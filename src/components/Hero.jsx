import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg-blob blob-1"></div>
      <div className="hero-bg-blob blob-2"></div>

      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h3 className="hero-subtitle">年に一度の祭典、開幕。</h3>
          <h1 className="hero-title">
            <span className="gradient-text">MIRAIS Fes</span>
            <span className="hero-year">2025</span>
          </h1>
          <span className="hero-date">2025.1.19 - 1.23</span>

          <div className="hero-copy-wrapper">
            <p className="hero-copy-main">
              新しい私に出会う、<br />
              熱狂の5日間。
            </p>
            <p className="hero-copy-sub">
              育休中も、復職後も。<br />
              自分らしい「未来」を描くヒントがここに。
            </p>
          </div>

          <motion.button
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            フェスに参加する <ArrowRight size={20} style={{ marginLeft: '10px' }} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

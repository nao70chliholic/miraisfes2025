import React from 'react';
import { motion } from 'framer-motion';
import { Baby, Briefcase, Search, Users, Heart, Star } from 'lucide-react';
import './Features.css';

const features = [
    {
        icon: <Baby size={32} />,
        title: "子育て・復職",
        desc: "育休中の不安を解消し、スムーズな復職や新しい働き方を見つけるヒントが満載。",
        color: "var(--primary-color)"
    },
    {
        icon: <Search size={32} />,
        title: "自分探し・自分磨き",
        desc: "「母」や「妻」だけではない、一人の「私」としての価値観や強みを再発見。",
        color: "var(--accent-color)"
    },
    {
        icon: <Briefcase size={32} />,
        title: "セカンドキャリア",
        desc: "副業・復業・独立など、会社員にとらわれない多様なキャリアの可能性を探求。",
        color: "var(--secondary-color)"
    }
];

const values = [
    {
        icon: <Users size={28} />,
        title: "安心安全な仲間",
        desc: "同じ志を持つ仲間と出会い、悩みや夢を共有できる場所。"
    },
    {
        icon: <Star size={28} />,
        title: "6ヶ月の自己研鑽",
        desc: "ただ過ぎ去る育休ではなく、未来のために種をまく期間。"
    },
    {
        icon: <Heart size={28} />,
        title: "自己肯定感UP",
        desc: "コミュニティ活動を通じて「誰かの役に立つ」喜びを実感。"
    }
];

export default function Features() {
    return (
        <section className="section container">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <span className="section-subtitle">CONTENTS & VALUE</span>
                <h2 className="section-title">MIRAISで得られるもの</h2>
                <p style={{ maxWidth: '600px', margin: '0 auto', color: '#94a3b8' }}>
                    MIRAISフェスでは、コミュニティの活動を凝縮した<br />多彩なコンテンツをお届けします。
                </p>
            </div>

            <div className="features-grid">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        className="glass-card feature-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className="feature-icon" style={{ color: feature.color }}>
                            {feature.icon}
                        </div>
                        <h3 className="feature-title">{feature.title}</h3>
                        <p className="feature-desc">{feature.desc}</p>
                    </motion.div>
                ))}
            </div>

            <div className="values-section">
                <div className="values-grid">
                    {values.map((value, index) => (
                        <motion.div
                            key={index}
                            className="value-item"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 + 0.3 }}
                        >
                            <div className="value-icon-wrapper">
                                {value.icon}
                            </div>
                            <div className="value-text">
                                <h4 className="value-title">{value.title}</h4>
                                <p className="value-desc">{value.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

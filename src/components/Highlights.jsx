import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Coffee, Music, Heart, Star } from 'lucide-react';
import './Highlights.css';

const highlights = [
    {
        id: 1,
        icon: <Zap size={32} />,
        title: "Talk Session",
        subtitle: "未来を拓くヒント",
        desc: "豪華ゲストによるトークセッション。育休後のキャリア、新しい働き方、パートナーシップなど、目からウロコの話題が満載。",
        color: "var(--primary-color)"
    },
    {
        id: 2,
        icon: <Sparkles size={32} />,
        title: "Workshops",
        subtitle: "「私」を見つける",
        desc: "手を動かし、対話するワークショップ。自分の強みや本当にやりたいことに気づく、熱気あふれる時間を体験しよう。",
        color: "var(--secondary-color)"
    },
    {
        id: 3,
        icon: <Coffee size={32} />,
        title: "Networking",
        subtitle: "仲間と出会う",
        desc: "地域別、テーマ別の交流会。同じ悩みや目標を持つ仲間と出会い、一歩踏み出す勇気をもらえる場所。",
        color: "var(--accent-color)"
    },
    {
        id: 4,
        icon: <Music size={32} />,
        title: "After Party",
        subtitle: "余韻を楽しむ",
        desc: "フェスの締めくくりは、リラックスした雰囲気で。MIRAISメンバーの温かさに触れ、明日への活力をチャージ。",
        color: "var(--warm-accent)"
    }
];

export default function Highlights() {
    return (
        <section className="section container">
            <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                <motion.span
                    className="section-subtitle"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    FESTIVAL HIGHLIGHTS
                </motion.span>
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    フェスを楽しむ<br />4つのコンテンツ
                </motion.h2>
                <p style={{ maxWidth: '600px', margin: '0 auto', color: '#94a3b8' }}>
                    「学ぶ」だけじゃない。「感じる」「つながる」「楽しむ」。<br />
                    MIRAISフェスならではの体験があなたを待っています。
                </p>
            </div>

            <div className="highlights-grid">
                {highlights.map((item, index) => (
                    <motion.div
                        key={item.id}
                        className="highlight-card glass-card"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        whileHover={{ y: -10 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className="highlight-icon-box" style={{ borderColor: item.color, color: item.color }}>
                            {item.icon}
                        </div>
                        <div className="highlight-content">
                            <span className="highlight-subtitle" style={{ color: item.color }}>{item.subtitle}</span>
                            <h3 className="highlight-title">{item.title}</h3>
                            <p className="highlight-desc">{item.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

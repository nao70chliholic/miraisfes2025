import React from 'react';
import { motion } from 'framer-motion';
import './Schedule.css';

const scheduleData = [
    {
        date: "1.19",
        day: "Sun",
        title: "Opening Day",
        theme: "「出会う」",
        events: [
            { time: "10:00", title: "Opening Ceremony", desc: "MIRAIS Fes 2025 開幕宣言" },
            { time: "13:00", title: "Keynote: Future of Work", desc: "これからの働き方と生き方" }
        ]
    },
    {
        date: "1.20",
        day: "Mon",
        title: "Career Day",
        theme: "「描く」",
        events: [
            { time: "12:00", title: "Lunch Session", desc: "復職後のリアルを語ろう" },
            { time: "21:00", title: "Night Talk", desc: "キャリアのモヤモヤ解消会" }
        ]
    },
    {
        date: "1.21",
        day: "Tue",
        title: "Learning Day",
        theme: "「学ぶ」",
        events: [
            { time: "10:00", title: "Skill Up Workshop", desc: "強みを見つけるワークショップ" },
            { time: "21:00", title: "Guest Session", desc: "プロに学ぶタイムマネジメント" }
        ]
    },
    {
        date: "1.22",
        day: "Wed",
        title: "Community Day",
        theme: "「繋がる」",
        events: [
            { time: "12:00", title: "Networking Lunch", desc: "地域別・属性別交流会" },
            { time: "21:00", title: "MIRAIS Night", desc: "メンバー限定の秘密の夜会" }
        ]
    },
    {
        date: "1.23",
        day: "Thu",
        title: "Grand Finale",
        theme: "「踏み出す」",
        events: [
            { time: "12:00", title: "Last Session", desc: "5日間の振り返りと宣言" },
            { time: "15:00", title: "Closing Ceremony", desc: "フィナーレ・未来への一歩" }
        ]
    }
];

export default function Schedule() {
    return (
        <section className="section container">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <span className="section-subtitle">WEEKLY SCHEDULE</span>
                <h2 className="section-title">5日間のタイムスケジュール</h2>
                <p style={{ maxWidth: '600px', margin: '0 auto', color: '#94a3b8' }}>
                    1/19(日)〜1/23(木)の5日間、<br />
                    あなたのライフスタイルに合わせて参加できる多彩なプログラム。
                </p>
            </div>

            <div className="schedule-container">
                {scheduleData.map((day, index) => (
                    <motion.div
                        key={index}
                        className="schedule-day-card glass-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className="schedule-date-box">
                            <span className="schedule-date">{day.date}</span>
                            <span className="schedule-day">{day.day}</span>
                        </div>
                        <div className="schedule-content">
                            <div className="schedule-header">
                                <h3 className="schedule-title">{day.title}</h3>
                                <span className="schedule-theme">Theme: {day.theme}</span>
                            </div>
                            <div className="schedule-events">
                                {day.events.map((event, i) => (
                                    <div key={i} className="event-item">
                                        <span className="event-time">{event.time}</span>
                                        <div className="event-details">
                                            <p className="event-title">{event.title}</p>
                                            <p className="event-desc">{event.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

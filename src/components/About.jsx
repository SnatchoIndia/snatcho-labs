import React from 'react';
import './About.css';

const About = () => {
    const stats = [
        {
            id: 1,
            icon: '❤️',
            number: '100%',
            label: 'Founder-Focused'
        },
        {
            id: 2,
            icon: '👥',
            number: '50+',
            label: 'Projects Delivered'
        },
        {
            id: 3,
            icon: '💡',
            title: 'Builders at Heart',
            subtitle: 'We understand startups because we\'ve been there'
        }
    ];

    return (
        <section id="about" className="about">
            <div className="about-container">
                <div className="about-content">
                    <div className="about-left">
                        <h2 className="about-title">
                            Why We Started <span className="highlight">Snatcho Labs</span>
                        </h2>
                        
                        <p className="about-text">
                            While building our own product, we realized most founders <span className="bold">overpay for development</span>, get locked into bad tech, and build things they don't need.
                        </p>

                        <p className="about-text">
                            We are <span className="bold">builders first, consultants second</span>. We focus on long-term relationships, not one-time projects.
                        </p>

                        <p className="about-text">
                            Our mission is to help founders make the right technical decisions early, avoid costly mistakes, and build products that actually solve real problems.
                        </p>
                    </div>

                    <div className="about-right">
                        <div className="stats-grid">
                            {stats.map((stat) => (
                                <div key={stat.id} className={`stat-card ${stat.title ? 'stat-large' : ''}`}>
                                    <div className="stat-icon">{stat.icon}</div>
                                    {stat.title ? (
                                        <>
                                            <h3 className="stat-title">{stat.title}</h3>
                                            <p className="stat-subtitle">{stat.subtitle}</p>
                                        </>
                                    ) : (
                                        <>
                                            <div className="stat-number">{stat.number}</div>
                                            <div className="stat-label">{stat.label}</div>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

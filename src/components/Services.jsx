import React from 'react';
import './Services.css';

const Services = () => {
    const services = [
        {
            id: 1,
            title: 'Startup Tech Infrastructure',
            subtitle: 'From idea to scalable architecture.',
            items: [
                'MVP development',
                'Tech architecture planning',
                'Product scaling strategy',
                'CTO advisory',
                'Startup tech roadmap'
            ],
            icon: 'rocket',
            color: '#10b981'
        },
        {
            id: 2,
            title: 'Websites & Web Applications',
            subtitle: 'Modern, fast, conversion-ready.',
            items: [
                'Business websites',
                'Startup landing pages',
                'Web apps & SaaS dashboards',
                'Admin panels',
                'Performance optimization'
            ],
            icon: 'globe',
            color: '#3b82f6'
        },
        {
            id: 3,
            title: 'Custom Software Solutions',
            subtitle: 'Built exactly for your workflow.',
            items: [
                'Internal business systems',
                'Workflow automation',
                'Custom portals',
                'Client management systems',
                'Data dashboards'
            ],
            icon: 'code',
            color: '#a855f7'
        },
        {
            id: 4,
            title: 'ERP & White-Label Systems',
            subtitle: 'End-to-end business management.',
            items: [
                'Accounting ERP deployment',
                'Inventory ERP systems',
                'White-label bookkeeping software',
                'CRM systems',
                'Multi-branch systems'
            ],
            icon: 'database',
            color: '#f97316'
        },
        {
            id: 5,
            title: 'AI & Automation Solutions',
            subtitle: 'Intelligent systems that work for you.',
            items: [
                'AI chatbots',
                'WhatsApp automation',
                'Workflow automation',
                'AI integrations',
                'Data intelligence tools'
            ],
            icon: 'automation',
            color: '#ec4899'
        },
        {
            id: 6,
            title: 'Hosting & Infrastructure',
            subtitle: 'Reliable, optimised, cost-efficient.',
            items: [
                'Cloud setup & server deployment',
                'Hosting management',
                'DevOps setup',
                'Performance monitoring',
                'Cost optimization'
            ],
            icon: 'hosting',
            color: '#06b6d4'
        }
    ];

    const getIconComponent = (iconType) => {
        switch(iconType) {
            case 'rocket':
                return (
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4z" fill="currentColor"/>
                    </svg>
                );
            case 'globe':
                return (
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" fill="currentColor"/>
                    </svg>
                );
            case 'code':
                return (
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.4 16.6L4.8 12l-1.4 1.4L9.4 19 21 7.4 19.6 6 9.4 16.6z" fill="currentColor"/>
                    </svg>
                );
            case 'database':
                return (
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="currentColor"/>
                        <path d="M12 4c-2.21 0-4 1.79-4 4h8c0-2.21-1.79-4-4-4zm6 7c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v5h12v-5z" fill="currentColor"/>
                    </svg>
                );
            case 'automation':
                return (
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="currentColor"/>
                    </svg>
                );
            case 'hosting':
                return (
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 13H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1v-6c0-.55-.45-1-1-1zm-1 6h-14v-4h14v4zm1-9H4c-.55 0-1 .45-1 1v2h18v-2c0-.55-.45-1-1-1zm0-4H4c-.55 0-1 .45-1 1v2h18V7c0-.55-.45-1-1-1z" fill="currentColor"/>
                    </svg>
                );
            default:
                return null;
        }
    };

    return (
        <section className="what-we-build">
            <div className="what-we-build-container">
                <p className="what-we-build-label">WHAT WE BUILD</p>
                <h2 className="what-we-build-title">Startup Tech Infrastructure</h2>
                <p className="what-we-build-description">Seven specialised service areas — covering everything a founder or business needs to build, launch, and scale.</p>

                <div className="services-grid">
                    {services.map((service) => (
                        <div key={service.id} className="service-card">
                            <div className="service-icon" style={{ background: service.color + '20' }}>
                                <div style={{ color: service.color }}>
                                    {getIconComponent(service.icon)}
                                </div>
                            </div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-subtitle">{service.subtitle}</p>
                            <ul className="service-list">
                                {service.items.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

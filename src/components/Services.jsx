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
        },
        {
            id: 7,
            title: 'CTO as a Service',
            subtitle: 'We become your startup\'s tech brain.',
            items: [
                'Product architecture',
                'Hiring guidance',
                'Vendor selection',
                'Development planning',
                'Scaling roadmap'
            ],
            icon: 'users',
            color: '#1f2937'
        }
    ];

    const getIconComponent = (iconType) => {
        switch(iconType) {
            case 'rocket':
                return (
                    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 6 7 13 7 13s7-7 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                );
            case 'globe':
                return (
                    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10"/>
                        <ellipse cx="12" cy="12" rx="3" ry="10"/>
                        <path d="M2 12h20" stroke="currentColor" strokeWidth="1" fill="none"/>
                    </svg>
                );
            case 'code':
                return (
                    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 7l-6 5 6 5M14 7l6 5-6 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                );
            case 'database':
                return (
                    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <rect x="3" y="3" width="18" height="4" rx="1"/>
                        <rect x="3" y="10" width="18" height="4" rx="1"/>
                        <rect x="3" y="17" width="18" height="4" rx="1"/>
                    </svg>
                );
            case 'automation':
                return (
                    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                );
            case 'hosting':
                return (
                    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="5" width="20" height="4" rx="1"/>
                        <rect x="2" y="12" width="20" height="4" rx="1"/>
                    </svg>
                );
            case 'users':
                return (
                    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.33 0-4 .67-4 2v2h8v-2c0-1.33-2.67-2-4-2z"/>
                        <path d="M16 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm2 9v-2c0-1.33-2.67-2-4-2-1.33 0-4 .67-4 2v2h8z"/>
                    </svg>
                );
            default:
                return null;
        }
    };

    return (
        <section id="services" className="what-we-build">
            <div className="what-we-build-container">
                <p className="what-we-build-label">WHAT WE BUILD</p>
                <h2 className="what-we-build-title">Startup Tech Infrastructure</h2>
                <p className="what-we-build-description">Seven specialised service areas — covering everything a founder or business needs to build, launch, and scale.</p>

                <div className="services-grid">
                    {services.map((service) => (
                        <div key={service.id} className="service-card">
                            <div className="service-icon" style={{ background: service.color }}>
                                <div style={{ color: '#ffffff' }}>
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

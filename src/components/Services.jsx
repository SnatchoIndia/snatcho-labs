import React from 'react';
import './Services.css';

const Services = () => {
    const services = [
        {
            id: 1,
            title: 'Startup Tech Infrastructure',
            description: 'MVP development, CTO advisory, tech roadmaps, and architecture decisions for early-stage founders.',
            icon: '🚀',
            color: 'teal'
        },
        {
            id: 2,
            title: 'Custom Software & Apps',
            description: 'SaaS platforms, admin panels, mobile apps, and web applications built with modern tech stacks.',
            icon: '< >',
            color: 'purple'
        },
        {
            id: 3,
            title: 'AI & Automation',
            description: 'AI chatbots, WhatsApp automation, workflow optimization, and intelligent business process automation.',
            icon: '⚡',
            color: 'green'
        },
        {
            id: 4,
            title: 'ERP & White-Label Solutions',
            description: 'Inventory management, CRM systems, billing platforms, and custom enterprise resource planning solutions.',
            icon: '▢',
            color: 'orange'
        }
    ];

    return (
        <section id="services" className="services">
            <div className="services-container">
                <div className="services-header">
                    <h2 className="services-title">What We <span className="highlight">Build</span></h2>
                </div>

                <div className="services-grid">
                    {services.map((service) => (
                        <div key={service.id} className={`service-card service-${service.color}`}>
                            <div className="service-icon">{service.icon}</div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

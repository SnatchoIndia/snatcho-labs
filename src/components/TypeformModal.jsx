import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './TypeformModal.css';

export default function TypeformModal({ isOpen, onClose, formId }) {
    const containerRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            // Load Typeform embed script
            const script = document.createElement('script');
            script.src = 'https://embed.typeform.com/next/embed.js';
            script.async = true;
            document.body.appendChild(script);

            return () => {
                document.body.removeChild(script);
            };
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    useEffect(() => {
        if (isOpen && containerRef.current && window.typeformEmbed) {
            window.typeformEmbed.load('#typeform-embed');
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return createPortal(
        <div className="typeform-modal-overlay" onClick={onClose}>
            <div className="typeform-modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="typeform-close-btn" onClick={onClose}>×</button>
                <div
                    ref={containerRef}
                    id="typeform-embed"
                    data-tf-live={formId}
                    data-tf-full-screen
                    data-tf-inline-on-mobile
                    data-tf-hide-headers
                    data-tf-hide-footer
                    className="typeform-iframe"
                ></div>
            </div>
        </div>,
        document.body
    );
}
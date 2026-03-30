import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import './TypeformModal.css';

export default function TypeformModal({ isOpen, onClose, formId }) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return createPortal(
        <div className="typeform-modal-overlay" onClick={onClose}>
            <div className="typeform-modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="typeform-close-btn" onClick={onClose}>×</button>
                <div className="typeform-iframe">
                    <iframe
                        src={formId}
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        title="Form"
                        allow="geolocation; microphone; camera; payment"
                        scrolling="yes"
                        style={{ border: 'none', touchAction: 'auto' }}
                    ></iframe>
                </div>
            </div>
        </div>,
        document.body
    );
}
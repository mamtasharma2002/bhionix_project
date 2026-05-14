import { useEffect } from 'react';

export default function Modal({ item, onClose }) {
  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  if (!item) {
    return null;
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button className="modal__backdrop" type="button" aria-label="Close details" onClick={onClose} />
      <div className="modal__panel">
        <button className="modal__close" type="button" onClick={onClose} aria-label="Close details">
          x
        </button>
        {item.meta ? <span className="eyebrow">{item.meta}</span> : null}
        <h3 id="modal-title">{item.title}</h3>
        <p>{item.body}</p>
        <button className="button button--primary" type="button" onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  );
}

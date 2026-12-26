import { useEffect, useRef } from 'react';

export default function Modal({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d.open) d.showModal();
  }, []);
  return (
    <dialog ref={ref} className="modal" aria-label={title} onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div className="modal-body">
        <button type="button" className="modal-close" onClick={() => ref.current.close()} aria-label="Close">×</button>
        <h2>{title}</h2>
        {children}
      </div>
    </dialog>
  );
}

import { useEffect, useRef, useState } from "react";
import styles from "./Modal.module.css";

const EXIT_MS = 200;

function Modal({ label, onClose, children }) {
  const ref = useRef(null);
  const [closing, setClosing] = useState(false);

  const close = (after = onClose) => {
    if (closing) return;
    setClosing(true);
    setTimeout(after, EXIT_MS);
  };

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className={styles.modal}
      aria-label={label}
      data-closing={closing || undefined}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClose={() => {
        if (!ref.current?.open) onClose();
      }}
    >
      {children(close)}
    </dialog>
  );
}

export default Modal;

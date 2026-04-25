import styles from './ConfirmDialog.module.css';

export default function ConfirmDialog({
  titleId,
  title,
  message,
  confirmLabel = 'Eliminar',
  cancelLabel = 'Cancelar',
  onConfirm,
  onCancel,
}) {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.iconWrap} aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2">
            <path d="M12 9v4M12 17h.01" strokeLinecap="round" />
            <path
              d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 id={titleId} className={styles.title}>{title}</h3>
      </header>

      <p className={styles.message}>{message}</p>

      <footer className={styles.footer}>
        <button type="button" onClick={onCancel} className={styles.btnSecondary}>
          {cancelLabel}
        </button>
        <button type="button" onClick={onConfirm} className={styles.btnDanger}>
          {confirmLabel}
        </button>
      </footer>
    </div>
  );
}

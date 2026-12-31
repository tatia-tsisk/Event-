import { useEffect, useRef } from 'react'
import { useLanguage } from '../LanguageContext'

function Modal({ className = '', labelledBy, onClose, onKeyDown, children }) {
  const { t } = useLanguage()
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal()
  }, [])

  const close = () => dialogRef.current.close()

  // The content fills the whole dialog, so a click on the dialog itself is a click outside it
  const handleClick = (e) => {
    if (e.target === dialogRef.current) close()
  }

  return (
    <dialog
      ref={dialogRef}
      className={`modal ${className}`}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={handleClick}
      onKeyDown={onKeyDown}
    >
      <div className="modal-content">
        <button type="button" className="modal-close" aria-label={t.close} onClick={close}>
          ×
        </button>
        {children}
      </div>
    </dialog>
  )
}

export default Modal

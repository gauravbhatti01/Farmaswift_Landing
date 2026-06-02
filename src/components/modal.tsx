"use client";
import { ReactNode } from "react";
import styles from "../styles/modal.module.css";
import { createPortal } from "react-dom";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({ isOpen, onClose, children }: ModalProps) {
  //Do not render if closed
  if (!isOpen) return null;

  // Sometimes you want the modal to always live at the root (body) no matter where it’s called from. You can do that with React Portal.
  return createPortal(
    <div className={styles.modal_overlay} role="dialog" aria-modal="true">
      <div
        className={`${styles.modal_container} bg-white rounded-2xl shadow-lg p-6 w-96 relative animate-fadeIn overflow-y-auto`}
      >
        {children}

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          aria-label="Close modal"
        >
          ✕
        </button>
      </div>
    </div>,
    document.body
  );
}

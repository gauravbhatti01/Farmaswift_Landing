"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";
import Modal from "./modal";
import JoinUsForm from "./forms/join_us_form";
import modalStyles from "../styles/modal.module.css";
import Image from "next/image";

// ------------------ TYPES ------------------
type ModalType = "joinUs" | "getApp" | null;

type ModalContextType = {
  openModal: (type: ModalType) => void;
  closeModal: () => void;
};

const ModalContext = createContext<ModalContextType | undefined>(undefined);
// ------------------ PROVIDER ------------------
export function ModalProvider({ children }: { children: ReactNode }) {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const openModal = (type: ModalType) => setActiveModal(type);
  const closeModal = () => setActiveModal(null);

  return (
    <ModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      {/* Join Us Modal lives here globally */}
      <Modal isOpen={activeModal === "joinUs"} onClose={closeModal}>
        <h2 className={modalStyles.modal_title}>Join the waitlist</h2>
        <JoinUsForm />
      </Modal>

      <Modal isOpen={activeModal === "getApp"} onClose={closeModal}>
        <h2 className={modalStyles.modal_title}>Get the Faramswift app</h2>
        <p className={modalStyles.modal_info_text}>
          Scan this QR code to download the app now
        </p>

        {/* QR Code */}
        <Image
          src="/assets/images/qr-code.svg"
          alt="QR Code to download the app"
          width={180}
          height={180}
          className={modalStyles.qr_code_image}
        />

        <p className={modalStyles.modal_info_text}>
          Or check it out in the app stores
        </p>

        {/* Store Buttons */}
        <div className="flex flex-wrap gap-4 mt-4 justify-center">
          <button aria-label="Get it on Google Play">
            <Image
              src="/assets/images/google-play-store.svg"
              alt="Google Play Store"
              width={160}
              height={48}
            />
          </button>
          <button aria-label="Get it on Apple App Store">
            <Image
              src="/assets/images/app-store.svg"
              alt="Apple App Store"
              width={160}
              height={48}
            />
          </button>
        </div>
      </Modal>
    </ModalContext.Provider>
  );
}

// ------------------ HOOK ------------------
export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used inside ModalProvider");
  }
  return context;
}

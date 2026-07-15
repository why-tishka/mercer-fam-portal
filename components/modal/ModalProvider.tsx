"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type ModalType =
  | "complaint"
  | "vacation"
  | "fatm"
  | "vzp"
  | "main"
  | null;

type ContextType = {
  modal: ModalType;
  openModal: (type: ModalType) => void;
  closeModal: () => void;
};

const ModalContext = createContext<ContextType>({
  modal: null,
  openModal: () => {},
  closeModal: () => {},
});

export function ModalProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [modal, setModal] = useState<ModalType>(null);

  return (
    <ModalContext.Provider
      value={{
        modal,
        openModal: setModal,
        closeModal: () => setModal(null),
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  return useContext(ModalContext);
}
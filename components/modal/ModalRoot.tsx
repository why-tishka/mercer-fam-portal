"use client";

import Modal from "./Modal";
import { useModal } from "./context";

import FormRenderer from "@/components/forms/FormRenderer";
import { FORM_REGISTRY } from "@/config/formRegistry";



export default function ModalRoot() {
  const { modal, close } = useModal();

  if (!modal) return null;

  

  const current = FORM_REGISTRY[modal];

  return (
    <Modal
      open
      title={current.title}
      onClose={close}
    >
      <FormRenderer
  formType={modal}
  fields={current.fields}
/>
    </Modal>
  );
}
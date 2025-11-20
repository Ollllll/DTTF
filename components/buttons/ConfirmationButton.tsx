import React from "react";
import useModal from "../../lib/hooks/useModal";
import Button from "../form/Button";
import Modal from "../modals/Modal";

type Props = {
  onConfirm: () => void;
  children?: React.ReactNode;
  action: "delete" | "edit";
  name: string;
};

export default function ConfirmationButton({
  onConfirm,
  children,
  action,
  name,
}: Props) {
  const { isOpen, toggle } = useModal();

  return (
    <>
      <button onClick={toggle}>{children}</button>
      <Modal
        title={`Are you sure you want to ${action} ${name}?`}
        isOpen={isOpen}
        toggle={toggle}
      >
        <div className="flex gap-4">
          <Button onClick={toggle}>No</Button>
          <Button
            style="delete"
            onClick={() => {
              onConfirm();
              toggle();
            }}
          >
            Yes
          </Button>
        </div>
      </Modal>
    </>
  );
}

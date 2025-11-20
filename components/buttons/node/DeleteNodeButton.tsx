import React from "react";
import { toast } from "react-toastify";
import BxsTrash from "../../icons/BxsTrash";
import ConfirmationButton from "../ConfirmationButton";

type Props = {
  nodeName: any;
  onMutate: () => void;
};

export default function DeleteNodeButton({ nodeName, onMutate }: Props) {
  return (
    <ConfirmationButton
      action="delete"
      name={nodeName}
      onConfirm={() => {
        fetch(
          `/api/external/digitaltwinservice/Database/DeleteNode?name=${encodeURIComponent(
            nodeName,
          )}`,
          {
            method: "POST",
          },
        )
          .then((r) => {
            onMutate();
            toast(`Deleted Node ${nodeName}`, {
              type: "success",
            });
          })
          .catch((e) => {
            toast("Error deleting Node", {
              type: "error",
            });
          });
      }}
    >
      <BxsTrash />
    </ConfirmationButton>
  );
}

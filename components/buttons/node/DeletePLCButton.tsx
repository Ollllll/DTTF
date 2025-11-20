import React from "react";
import { toast } from "react-toastify";
import BxsTrash from "../../icons/BxsTrash";
import ConfirmationButton from "../ConfirmationButton";

type Props = {
  deviceName: string;
  type: "plc" | "robot";
  mutate: any;
};

export default function DeletePLCButton({ deviceName, type, mutate }: Props) {
  return (
    <ConfirmationButton
      action="delete"
      name={deviceName}
      onConfirm={() => {
        fetch(
          `/api/external/digitaltwinservice/Database/DeleteDevice?name=${encodeURIComponent(deviceName)}&type=${encodeURIComponent(type)}`,
          {
            method: "POST",
          },
        )
          .then((r) => {
            mutate();
            toast(`Deleted ${deviceName}`, {
              type: "success",
            });
          })
          .catch((e) => {
            toast("Error deleting device", {
              type: "error",
            });
          });
      }}
    >
      <BxsTrash />
    </ConfirmationButton>
  );
}

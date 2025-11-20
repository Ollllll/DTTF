import { toast } from "react-toastify";
import {
  TButtonCard,
  TButtonCardButtonPLCCommand,
} from "../../../lib/types/DashboardCard";
import Modal from "../../modals/Modal";
import ButtonForm from "../forms/ButtonForm";

type Props = {
  dashboardId: string;
  cardId: string;
  card: TButtonCard;
  onMutate: () => void;
  isOpen: boolean;
  toggle: () => void;
  index: number;
};

export default function UpdateButtonModal({
  dashboardId,
  cardId,
  card,
  onMutate,
  isOpen,
  toggle,
  index,
}: Props) {
  function formSubmit(values: any) {
    let card_instantiated = Object.assign(
      new TButtonCard([]),
      JSON.parse(JSON.stringify(card)),
    );

    card_instantiated.replaceButton(
      index,
      new TButtonCardButtonPLCCommand(values.label, values.node, values.value),
    );

    fetch(`/api/dashboards/${dashboardId}/cards/${cardId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: card_instantiated,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        onMutate();
        toggle();
        toast(`Updated Button in Card`, {
          type: "success",
        });
      })
      .catch((e) => {
        toast("Error updating Button in Card", {
          type: "error",
        });
      });
  }

  if (!card.buttons[index]) return null;

  return (
    <>
      <Modal isOpen={isOpen} toggle={toggle} closButton={false}>
        <ButtonForm
          onSubmit={formSubmit}
          onCancel={toggle}
          initialValues={{
            plc: "",
            label: (card.buttons[index] as TButtonCardButtonPLCCommand).label,
            node: (card.buttons[index] as TButtonCardButtonPLCCommand).nodeName,
            value: (card.buttons[index] as TButtonCardButtonPLCCommand).value,
          }}
        />
      </Modal>
    </>
  );
}

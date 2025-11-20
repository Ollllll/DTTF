import {
  TButtonCard,
  TButtonCardButtonPLCCommand,
} from "../../../lib/types/DashboardCard";
import useModal from "../../../lib/hooks/useModal";
import Modal from "../../modals/Modal";
import ButtonForm from "../forms/ButtonForm";
import { toast } from "react-toastify";

type Props = {
  dashboardId: string;
  cardId: string;
  card: TButtonCard;
  onMutate: () => void;
  isOpen: boolean;
  toggle: () => void;
};

export default function AddButtonModal({
  dashboardId,
  cardId,
  card,
  onMutate,
  isOpen,
  toggle,
}: Props) {
  function formSubmit(values: any) {
    let card_instantiated = Object.assign(
      new TButtonCard([]),
      JSON.parse(JSON.stringify(card)),
    );

    card_instantiated.addButton(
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
        toggle();
        onMutate();
        toast(`Added Button to Card`, {
          type: "success",
        });
      })
      .catch((e) => {
        toast("Error adding Button to Card", {
          type: "error",
        });
      });
  }

  return (
    <>
      <Modal
        isOpen={isOpen}
        toggle={toggle}
        closButton={false}
        title="Add Button to Card"
      >
        <ButtonForm onSubmit={formSubmit} onCancel={toggle} />
      </Modal>
    </>
  );
}

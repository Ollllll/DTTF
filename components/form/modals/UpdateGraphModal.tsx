import { toast } from "react-toastify";
import {
  TButtonCard,
  TButtonCardButtonPLCCommand,
  TGraphCard,
} from "../../../lib/types/DashboardCard";
import Modal from "../../modals/Modal";
import ButtonForm from "../forms/ButtonForm";
import GraphCardForm from "../forms/GraphCardForm";

type Props = {
  dashboardId: string;
  cardId: string;
  card: TGraphCard;
  onMutate: () => void;
  isOpen: boolean;
  toggle: () => void;
};

export default function UpdateGraphModal({
  dashboardId,
  cardId,
  card,
  onMutate,
  isOpen,
  toggle,
}: Props) {
  function formSubmit(values: any) {
    let card_instantiated = Object.assign(
      new TGraphCard([]),
      JSON.parse(JSON.stringify(card)),
    );
    card_instantiated.nodeNames = values.nodeNames;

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
        toast(`Updated Graph in Card`, {
          type: "success",
        });
      })
      .catch((e) => {
        toast("Error updating Graph in Card", {
          type: "error",
        });
      });
  }

  return (
    <>
      <Modal isOpen={isOpen} toggle={toggle} closButton={false}>
        <GraphCardForm
          onSubmit={formSubmit}
          onCancel={toggle}
          initialValues={{
            nodeNames: card.nodeNames,
          }}
        />
      </Modal>
    </>
  );
}

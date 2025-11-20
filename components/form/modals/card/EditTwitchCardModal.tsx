import { toast } from "react-toastify";
import { TTwtichCard } from "../../../../lib/types/DashboardCard";
import Modal from "../../../modals/Modal";
import TwitchCardForm from "../../forms/TwitchCardForm";

type Props = {
  dashboardId: string;
  onMutate: () => void;
  toggle: () => void;
  cardId: string;
  title: string;
  data: TTwtichCard;
  isOpen: boolean;
};

export default function EditTwitchCardModal({
  dashboardId,
  onMutate,
  toggle,
  cardId,
  title,
  data,
  isOpen,
}: Props) {
  function onSubmit(values: any) {
    fetch(`/api/dashboards/${dashboardId}/cards/${cardId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: values.name,
        data: new TTwtichCard(values.streamer),
        weight: 1,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        toggle();
        onMutate();
        toast(`Edited Twitch Card`, {
          type: "success",
        });
      })
      .catch((e) => {
        toast("Error editing Twitch Card", {
          type: "error",
        });
      });
  }

  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      closButton={false}
      title="Edit Twitch Card"
    >
      <TwitchCardForm
        onSubmit={onSubmit}
        onCancel={toggle}
        initialValues={{
          name: title,
          streamer: data?.streamer,
        }}
      />
    </Modal>
  );
}
